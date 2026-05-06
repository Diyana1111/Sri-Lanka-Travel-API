# Sri Lanka Travel API

A custom REST API built with Node.js that provides information about popular travel destinations in Sri Lanka.

---

## Features

- Get all travel destinations
- Filter destinations using query parameters
- Search destinations using path parameters
- Add new destinations using POST requests
- JSON responses
- UUID generation for every destination
- CORS support

---

## Technologies Used

- Node.js
- JavaScript
- UUID package

---

## Installation

Clone the repository:

```bash
git clone YOUR_GITHUB_REPO_URL
```

Navigate into the project folder:

```bash
cd sri-lanka-travel-api
```

Install dependencies:

```bash
npm install
```

Start the server:

```bash
npm start
```

---

## Server

The server runs on:

```bash
http://localhost:8000
```

---

## API Endpoints

### Get all destinations

```http
GET /api
```

---

### Filter destinations using query parameters

```http
GET /api?location=Matale
```

```http
GET /api?is_open_to_public=true
```

---

### Get destinations by location

```http
GET /api/location/Matale
```

---

### Get destinations by name

```http
GET /api/name/Sigiriya
```

---

### Add a new destination

```http
POST /api
```

Example request body:

```json
{
  "name": "Hikkaduwa",
  "location": "Galle",
  "country": "Sri Lanka",
  "continent": "Asia",
  "is_open_to_public": true
}
```

---

## Example Response

```json
{
  "name": "Sigiriya",
  "location": "Matale",
  "country": "Sri Lanka",
  "continent": "Asia",
  "is_open_to_public": true,
  "details": [
    {
      "fun_fact": "Known as the Lion Rock Fortress"
    },
    {
      "description": "Ancient rock fortress surrounded by gardens and frescoes"
    }
  ],
  "uuid": "generated-uuid"
}
```

---

## Project Structure

```bash
sri-lanka-travel-api/
│
├── data/
│   └── data.js
│
├── utils/
│   ├── getDataByQueryParams.js
│   ├── getDataByPathParams.js
│   └── sendJSONResponse.js
│
├── frontend/
│   ├── index.html
│   └── frontend.js
│
├── server.js
├── package.json
├── package-lock.json
├── .gitignore
└── README.md
```

---

## Author

Diyana Jayasekara
