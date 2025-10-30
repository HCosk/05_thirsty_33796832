# Hot Pot Drinks Shop (05_THIRSTY_33796832)

This project is a **Node.js** and **Express** web application that uses **EJS templates** to display pages for a drinks shop.  
It includes pages for shop information, customer registration, product search, and a customer survey form.

---

## Setup Instructions

### 1. Initialize the Project
Open your terminal in the project folder and run:

```
npm init
npm install express
npm install ejs
```

### 2. Start the Server
Run the following command to start the server:

```
node index.js
```

### 3. Open in Browser
Once the server is running, open your browser and go to:

```
http://localhost:8000
```

---

## Folder Structure

```
05_THIRSTY_33796832/
├── public/
│   └── styles.css          # Global stylesheet
│
├── routes/
│   └── main.js             # Contains all route definitions
│
├── views/
│   ├── about.ejs           # About page
│   ├── index.ejs           # Home page
│   ├── register.ejs        # Registration page
│   ├── search.ejs          # Search page
│   ├── survey.ejs          # Customer survey form
│   └── surveyResults.ejs   # Survey results page
│
├── index.js                # Main Express server setup
├── package.json            # Project configuration
└── README.md               # Documentation
```

---

## Application Data

### Shop Data
The shop data is stored directly in the server code:

```js
var shopData = {
  shopName: "Hot Pot",
  productCategories: ["Beer", "Wine", "Soft Drinks", "Hot Drinks"]
};
```

### Shop Locations
Additional shop locations are included for the About page:

```js
const shops = [
  {
    name: "Kingston Branch",
    manager: "Hakan Coskun",
    address: "123 Victoria Road, Kingston Upon Thames"
  },
  {
    name: "Westminster Branch",
    manager: "John Smith",
    address: "45 Chocolate Cake, London"
  },
  {
    name: "Lewisham Branch",
    manager: "Œfbu Gfuyi",
    address: "789 Center Road, Lewisham"
  }
];
```

---

## Routes Explained

| Route | Description |
|--------|-------------|
| `/` | Displays the home page with the shop name and introduction. |
| `/about` | Shows information about the shop and a list of branches with manager names and addresses. |
| `/register` | Displays a simple registration form for customers (data not stored). |
| `/search` | Displays a search page placeholder for future functionality. |
| `/survey` (GET) | Displays a customer survey form asking for first name, surname, email, age, drink category, and student status. |
| `/survey` (POST) | Handles form submissions and displays the survey results on a new page. |

---

## Styling

A single stylesheet located at `public/styles.css` provides consistent styling across all pages, ensuring a simple and clean layout.

---

## Technologies Used

- **Node.js**
- **Express.js**
- **EJS (Embedded JavaScript Templates)**
- **HTML5**
- **CSS3**

---

## Notes

- No database is used yet — data is stored temporarily in memory.  
- This project is designed to demonstrate routing, templating, and form handling with EJS.
