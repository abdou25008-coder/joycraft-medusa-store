FROM nginx:alpine
COPY public /usr/share/nginx/html
COPY styles /usr/share/nginx/html/styles
COPY js /usr/share/nginx/html/js
EXPOSE 8000
RUN sed -i 's/listen  *80;/listen 8000;/g' /etc/nginx/conf.d/default.conf
CMD ["nginx", "-g", "daemon off;"]
