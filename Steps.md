1. Create DB:
   CREATE DATABASE IF NOT EXISTS food_ordering_app;

USE food_ordering_app;

CREATE TABLE IF NOT EXISTS food_items (
id INT AUTO_INCREMENT PRIMARY KEY,
name VARCHAR(100) NOT NULL,
category VARCHAR(50),
price DECIMAL(6,2),
description TEXT,
image_url VARCHAR(255)
);

Step 2: Back-end
a) Dependencies:
npm init -y

npm install express mysql2 dotenv cors
npm install --save-dev typescript ts-node-dev @types/node @types/express @types/cors

b) npx tsc --init
and then Updation in ts-config.json
{
"compilerOptions": {
"target": "ES2020",
"module": "commonjs",
"outDir": "dist",
"rootDir": "src",
"strict": true,
"esModuleInterop": true,
"skipLibCheck": true
}
}
c) Create folder structure as in ppt
d) .env file entries
PORT=3000
DB_HOST=localhost
DB_PORT=3306
DB_USER=root
DB_PASSWORD=yourpassword
DB_NAME=food_ordering_app

e) write code for interface src/models/IFoodItem.ts
f) Write code for services
g) write code for controllers
h) write code for routes
i) write code for app.ts or index.ts
j) add start script: "scripts": {
"dev": "ts-node-dev src/app.ts"
}
k) npm run dev

Front-end:
===========

1. Create food app => ng new app

2. Create components,services & models
ng generate component components/food-list
ng generate component components/edit-food
ng generate service services/food
ng generate interface models/food-item
Install angular material: ng add @angular/material

3. Write code for interface
4. Create environment file under app/environment folder. if environment folder is not present, create it manually and add the below code
src/environments/environment.ts
export const environment = {
  production: false,
  apiUrl: 'http://localhost:3000/api/foods'
};


5. write code for service
6. Write the component code 