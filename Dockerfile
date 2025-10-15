# Sử dụng image web server nhẹ
FROM nginx:alpine

# Copy mã nguồn vào container
COPY ./src /usr/share/nginx/html


# Expose port 80
EXPOSE 80

# Container sẽ chạy nginx mặc định
