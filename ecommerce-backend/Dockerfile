# ==========================
# Stage 1: Build ứng dụng
# ==========================

# Sử dụng Maven + JDK 17 để build project
FROM maven:3.9.9-amazoncorretto-17 AS build

# Thư mục làm việc trong container
WORKDIR /app

# Copy file pom.xml trước để tận dụng cache Docker
COPY pom.xml .

# Copy toàn bộ source code
COPY src ./src

# Build project và bỏ qua test
RUN mvn clean package -DskipTests


# ==========================
# Stage 2: Runtime
# ==========================

# Chỉ cần JDK để chạy file jar
FROM amazoncorretto:17.0.12

# Thư mục làm việc
WORKDIR /app

# Copy file jar từ stage build
COPY --from=build /app/target/*.jar app.jar

# Mở cổng ứng dụng
EXPOSE 8080

# Chạy ứng dụng
ENTRYPOINT ["java", "-jar", "app.jar"]