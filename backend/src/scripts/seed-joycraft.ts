import { ExecArgs } from "@medusajs/framework/types";
import {
  ContainerRegistrationKeys,
  Modules,
  ProductStatus,
} from "@medusajs/framework/utils";
import {
  createApiKeysWorkflow,
  createInventoryLevelsWorkflow,
  createProductCategoriesWorkflow,
  createProductsWorkflow,
  createRegionsWorkflow,
  createSalesChannelsWorkflow,
  createShippingOptionsWorkflow,
  createShippingProfilesWorkflow,
  createStockLocationsWorkflow,
  createTaxRegionsWorkflow,
  linkSalesChannelsToApiKeyWorkflow,
  linkSalesChannelsToStockLocationWorkflow,
  updateStoresWorkflow,
} from "@medusajs/medusa/core-flows";

export default async function seedJoyCraftStore({ container }: ExecArgs) {
  const logger = container.resolve(ContainerRegistrationKeys.LOGGER);
  const link = container.resolve(ContainerRegistrationKeys.LINK);
  const query = container.resolve(ContainerRegistrationKeys.QUERY);
  const fulfillmentModuleService = container.resolve(Modules.FULFILLMENT);
  const salesChannelModuleService = container.resolve(Modules.SALES_CHANNEL);
  const storeModuleService = container.resolve(Modules.STORE);

  const usCountries = ["us", "ca"];
  const intlCountries = ["gb", "de", "fr", "es", "it", "eg", "ae", "sa"];

  logger.info("Seeding JoyCraft Pet Products store...");

  const [store] = await storeModuleService.listStores();
  let defaultSalesChannel = await salesChannelModuleService.listSalesChannels({
    name: "JoyCraft Online Store",
  });

  if (!defaultSalesChannel.length) {
    const { result: salesChannelResult } = await createSalesChannelsWorkflow(
      container
    ).run({
      input: {
        salesChannelsData: [
          {
            name: "JoyCraft Online Store",
            description: "Official JoyCraft Pet Products headless storefront channel",
          },
        ],
      },
    });
    defaultSalesChannel = salesChannelResult;
  }

  await updateStoresWorkflow(container).run({
    input: {
      selector: { id: store.id },
      update: {
        name: "JoyCraft Pet Store",
        default_sales_channel_id: defaultSalesChannel[0].id,
        supported_currencies: [
          { currency_code: "usd", is_default: true },
          { currency_code: "eur" },
        ],
      },
    },
  });

  logger.info("Creating JoyCraft regions & tax rules...");
  const { result: regionResult } = await createRegionsWorkflow(container).run({
    input: {
      regions: [
        {
          name: "North America",
          currency_code: "usd",
          countries: usCountries,
          payment_providers: ["pp_system_default"],
        },
        {
          name: "International",
          currency_code: "eur",
          countries: intlCountries,
          payment_providers: ["pp_system_default"],
        },
      ],
    },
  });

  const usRegion = regionResult[0];

  await createTaxRegionsWorkflow(container).run({
    input: [...usCountries, ...intlCountries].map((country_code) => ({
      country_code,
    })),
  });

  logger.info("Setting up JoyCraft US fulfillment warehouse...");
  const { result: stockLocationResult } = await createStockLocationsWorkflow(
    container
  ).run({
    input: {
      locations: [
        {
          name: "JoyCraft Fulfillment Hub",
          address: {
            city: "Austin",
            country_code: "US",
            address_1: "742 Evergreen Pet Way",
            postal_code: "78701",
          },
        },
      ],
    },
  });
  const stockLocation = stockLocationResult[0];

  await link.create({
    [Modules.STOCK_LOCATION]: {
      stock_location_id: stockLocation.id,
    },
    [Modules.FULFILLMENT]: {
      fulfillment_provider_id: "manual_manual",
    },
  });

  const shippingProfiles = await fulfillmentModuleService.listShippingProfiles({
    type: "default",
  });
  let shippingProfile = shippingProfiles[0];
  if (!shippingProfile) {
    const { result } = await createShippingProfilesWorkflow(container).run({
      input: {
        data: [{ name: "JoyCraft Standard Profile", type: "default" }],
      },
    });
    shippingProfile = result[0];
  }

  const fulfillmentSet = await fulfillmentModuleService.createFulfillmentSets({
    name: "JoyCraft Shipping Network",
    type: "shipping",
    service_zones: [
      {
        name: "North America & Global",
        geo_zones: [...usCountries, ...intlCountries].map((country_code) => ({
          country_code,
          type: "country" as const,
        })),
      },
    ],
  });

  await link.create({
    [Modules.STOCK_LOCATION]: {
      stock_location_id: stockLocation.id,
    },
    [Modules.FULFILLMENT]: {
      fulfillment_set_id: fulfillmentSet.id,
    },
  });

  await createShippingOptionsWorkflow(container).run({
    input: [
      {
        name: "Standard Joy Shipping (3-5 days)",
        price_type: "flat",
        provider_id: "manual_manual",
        service_zone_id: fulfillmentSet.service_zones[0].id,
        shipping_profile_id: shippingProfile.id,
        type: {
          label: "Standard",
          description: "Tracked delivery in 3-5 business days.",
          code: "standard",
        },
        prices: [
          { currency_code: "usd", amount: 599 },
          { currency_code: "eur", amount: 699 },
          { region_id: usRegion.id, amount: 599 },
        ],
        rules: [
          { attribute: "enabled_in_store", value: "true", operator: "eq" },
          { attribute: "is_return", value: "false", operator: "eq" },
        ],
      },
      {
        name: "Express Priority Delivery (1-2 days)",
        price_type: "flat",
        provider_id: "manual_manual",
        service_zone_id: fulfillmentSet.service_zones[0].id,
        shipping_profile_id: shippingProfile.id,
        type: {
          label: "Express",
          description: "Fast priority courier right to your doorstep.",
          code: "express",
        },
        prices: [
          { currency_code: "usd", amount: 1299 },
          { currency_code: "eur", amount: 1499 },
          { region_id: usRegion.id, amount: 1299 },
        ],
        rules: [
          { attribute: "enabled_in_store", value: "true", operator: "eq" },
          { attribute: "is_return", value: "false", operator: "eq" },
        ],
      },
    ],
  });

  await linkSalesChannelsToStockLocationWorkflow(container).run({
    input: {
      id: stockLocation.id,
      add: [defaultSalesChannel[0].id],
    },
  });

  const { result: publishableApiKeyResult } = await createApiKeysWorkflow(
    container
  ).run({
    input: {
      api_keys: [
        {
          title: "JoyCraft Storefront Key",
          type: "publishable",
          created_by: "",
        },
      ],
    },
  });
  const publishableApiKey = publishableApiKeyResult[0];

  await linkSalesChannelsToApiKeyWorkflow(container).run({
    input: {
      id: publishableApiKey.id,
      add: [defaultSalesChannel[0].id],
    },
  });

  logger.info("Creating JoyCraft pet product categories...");
  const { result: categoryResult } = await createProductCategoriesWorkflow(
    container
  ).run({
    input: {
      product_categories: [
        { name: "Dogs", handle: "dogs", is_active: true },
        { name: "Cats", handle: "cats", is_active: true },
        { name: "Birds", handle: "birds", is_active: true },
        { name: "Small Pets", handle: "small-pets", is_active: true },
        { name: "Plush Toys", handle: "plush-toys", is_active: true },
        { name: "Care & Grooming", handle: "care-grooming", is_active: true },
      ],
    },
  });

  const byHandle = (h: string) =>
    categoryResult.find((c) => c.handle === h)!.id;

  logger.info("Seeding JoyCraft flagship pet catalog...");
  await createProductsWorkflow(container).run({
    input: {
      products: [
        {
          title: "Golden Joy Interactive Puzzle Toy",
          handle: "golden-joy-puzzle-toy",
          description:
            "Keep clever pups engaged for hours with sliding chambers, non-slip base, and food-safe BPA-free construction designed to slow down fast eaters.",
          category_ids: [byHandle("dogs")],
          status: ProductStatus.PUBLISHED,
          shipping_profile_id: shippingProfile.id,
          options: [{ title: "Difficulty", values: ["Level 1", "Level 2"] }],
          variants: [
            {
              title: "Level 1 - Starter",
              sku: "JC-DOG-PUZ-L1",
              options: { Difficulty: "Level 1" },
              prices: [
                { amount: 2499, currency_code: "usd" },
                { amount: 2299, currency_code: "eur" },
              ],
            },
            {
              title: "Level 2 - Genius",
              sku: "JC-DOG-PUZ-L2",
              options: { Difficulty: "Level 2" },
              prices: [
                { amount: 2999, currency_code: "usd" },
                { amount: 2799, currency_code: "eur" },
              ],
            },
          ],
          sales_channels: [{ id: defaultSalesChannel[0].id }],
        },
        {
          title: "CloudPurr Orthopedic Cat Lounger",
          handle: "cloudpurr-orthopedic-cat-lounger",
          description:
            "Ultra-soft cloud plush bed with supportive memory-foam bolsters and machine-washable navy-piped cover built for deep feline naps.",
          category_ids: [byHandle("cats")],
          status: ProductStatus.PUBLISHED,
          shipping_profile_id: shippingProfile.id,
          options: [{ title: "Size", values: ["Standard", "Large"] }],
          variants: [
            {
              title: "Standard (20 in)",
              sku: "JC-CAT-BED-STD",
              options: { Size: "Standard" },
              prices: [
                { amount: 4999, currency_code: "usd" },
                { amount: 4599, currency_code: "eur" },
              ],
            },
            {
              title: "Large (26 in)",
              sku: "JC-CAT-BED-LRG",
              options: { Size: "Large" },
              prices: [
                { amount: 6499, currency_code: "usd" },
                { amount: 5999, currency_code: "eur" },
              ],
            },
          ],
          sales_channels: [{ id: defaultSalesChannel[0].id }],
        },
        {
          title: "Rainbow Macaw Foraging & Perch Kit",
          handle: "rainbow-macaw-foraging-kit",
          description:
            "Hand-selected natural hardwood perch paired with colorful seagrass foraging cups and vegetable-dyed chew blocks for curious parrots.",
          category_ids: [byHandle("birds")],
          status: ProductStatus.PUBLISHED,
          shipping_profile_id: shippingProfile.id,
          options: [{ title: "Pack", values: ["Medium Birds", "Large Parrots"] }],
          variants: [
            {
              title: "Medium Birds",
              sku: "JC-BRD-KIT-MED",
              options: { Pack: "Medium Birds" },
              prices: [
                { amount: 2999, currency_code: "usd" },
                { amount: 2799, currency_code: "eur" },
              ],
            },
            {
              title: "Large Parrots",
              sku: "JC-BRD-KIT-LRG",
              options: { Pack: "Large Parrots" },
              prices: [
                { amount: 3999, currency_code: "usd" },
                { amount: 3699, currency_code: "eur" },
              ],
            },
          ],
          sales_channels: [{ id: defaultSalesChannel[0].id }],
        },
        {
          title: "HoppyHaven Hay & Chew Enrichment Bundle",
          handle: "hoppyhaven-hay-chew-bundle",
          description:
            "Sun-cured organic timothy hay paired with a woven seagrass tunnel and apple-wood dental chews for happy rabbits and guinea pigs.",
          category_ids: [byHandle("small-pets")],
          status: ProductStatus.PUBLISHED,
          shipping_profile_id: shippingProfile.id,
          options: [{ title: "Bundle", values: ["Starter Box", "Mega Box"] }],
          variants: [
            {
              title: "Starter Box",
              sku: "JC-SMP-HAY-STR",
              options: { Bundle: "Starter Box" },
              prices: [
                { amount: 1999, currency_code: "usd" },
                { amount: 1850, currency_code: "eur" },
              ],
            },
            {
              title: "Mega Box",
              sku: "JC-SMP-HAY-MGA",
              options: { Bundle: "Mega Box" },
              prices: [
                { amount: 3499, currency_code: "usd" },
                { amount: 3199, currency_code: "eur" },
              ],
            },
          ],
          sales_channels: [{ id: defaultSalesChannel[0].id }],
        },
        {
          title: "SplashDuck & OctoPlush Soft Buddy Duo",
          handle: "splashduck-octoplush-buddy-duo",
          description:
            "Our signature JoyCraft mascot plush duo featuring reinforced double-stitched seams and gentle dual squeakers for joyful fetch and cuddle time.",
          category_ids: [byHandle("plush-toys"), byHandle("dogs")],
          status: ProductStatus.PUBLISHED,
          shipping_profile_id: shippingProfile.id,
          options: [{ title: "Set", values: ["Duo Pack", "Single Duck"] }],
          variants: [
            {
              title: "Duo Pack (Duck + Octopus)",
              sku: "JC-PLS-DUO-01",
              options: { Set: "Duo Pack" },
              prices: [
                { amount: 2299, currency_code: "usd" },
                { amount: 2099, currency_code: "eur" },
              ],
            },
            {
              title: "Single Duckling",
              sku: "JC-PLS-DCK-01",
              options: { Set: "Single Duck" },
              prices: [
                { amount: 1399, currency_code: "usd" },
                { amount: 1299, currency_code: "eur" },
              ],
            },
          ],
          sales_channels: [{ id: defaultSalesChannel[0].id }],
        },
        {
          title: "VelvetPaws Organic Grooming & Balm Set",
          handle: "velvetpaws-organic-grooming-set",
          description:
            "Vet-approved botanical grooming trio: bamboo bristle brush, soothing chamomile coat mist, and beeswax paw-shield balm.",
          category_ids: [byHandle("care-grooming")],
          status: ProductStatus.PUBLISHED,
          shipping_profile_id: shippingProfile.id,
          options: [{ title: "Formula", values: ["Unscented", "Chamomile"] }],
          variants: [
            {
              title: "Unscented Sensitive",
              sku: "JC-CAR-GRM-UNS",
              options: { Formula: "Unscented" },
              prices: [
                { amount: 3499, currency_code: "usd" },
                { amount: 3199, currency_code: "eur" },
              ],
            },
            {
              title: "Chamomile Fresh",
              sku: "JC-CAR-GRM-CHM",
              options: { Formula: "Chamomile" },
              prices: [
                { amount: 3699, currency_code: "usd" },
                { amount: 3399, currency_code: "eur" },
              ],
            },
          ],
          sales_channels: [{ id: defaultSalesChannel[0].id }],
        },
      ],
    },
  });

  logger.info("Initializing inventory levels...");
  const { data: inventoryItems } = await query.graph({
    entity: "inventory_item",
    fields: ["id"],
  });

  await createInventoryLevelsWorkflow(container).run({
    input: {
      inventory_levels: inventoryItems.map((item) => ({
        location_id: stockLocation.id,
        stocked_quantity: 250,
        inventory_item_id: item.id,
      })),
    },
  });

  logger.info(
    `JoyCraft store seed complete! Publishable API Key: ${publishableApiKey.token}`
  );
}
