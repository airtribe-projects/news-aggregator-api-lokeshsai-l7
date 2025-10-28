# NEWS AGGREGATOR API

A backend API built using Node.js, Express, and MongoDB, integrating the GNews API to fetch and serve real-time news articles. The application supports user authentication and authorization, allowing users to sign up, log in, and manage personalized preferences such as topics and categories.

## Features

- 🔐 User Authentication — Secure signup and login using JWT.
- ⚙️ Authorization Middleware — Protects routes and ensures user-specific access.
- 📰 News Fetching via GNews API — Get real-time news data from various sources.
- 🧠 User Preferences — Store and retrieve preferred topics (e.g., sports, tech, etc.).
- 🗂️ MongoDB Integration — Persistent storage for user credentials and preferences.
- 🧩 RESTful API Architecture — Clean and modular Express structure.
- 🧪 Testing Ready — Includes example test setup using Supertest and Tap/Jest.

## Install Dependencies

```
npm install
```

## Run Development Server

```
npm run dev
```

## To run the test cases

```
npm run test
```

## API Endpoints

| Method |       Endpoint        |           Description            |
| ------ | :-------------------: | :------------------------------: |
| POST   |     /users/signup     |         Create the user          |
| POST   |     /users/login      |      Authenticate the user       |
| GET    |  /users/preferences   |     Get the user preferences     |
| PUT    |  /users/preferences   |   Update the user preferences    |
| GET    |         /news         |      Get the top headlines       |
| GET    | /news/search/:keyword | Get the news based on the keword |

## Example Responses

```
POST /users/signup

Request Body
{
    "name": "Ash Ketchum",
    "email" : "pokemon@email.com",
    "password": "Pikachu@1234",
    "preferences" : ["cartoons", "anime"],
}

Response Body
{
    "dbUser": {
        "name": "Ash Ketchum",
        "email": "pokemon@email.com",
        "password": "$2b$10$5MGXFk/ngh13E8x2vv93e.u1NuZV2V4tBMw/Jow5ADB/EhNVySqVm",
        "preferences": [
            "cartoons",
            "anime"
        ],
        "_id": "6900b388f9c08bdec39d490c",
        "__v": 0
    }
}
```

```
POST /users/login

Request Body
{
    "email" : "pokemon@email.com",
    "password": "Pikachu@1234",
}

Response Body

{
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9......"
}

```

```
GET /users/preferences

Request Headers
Authorization : Bearer {token}

Response Body
{
    "preferences": [
        "cartoons",
        "anime"
    ]
}

```

```
PUT /users/preferences

Request Headers
Authorization : Bearer {token}

Request Body
{
    "preferences": [
        "movies",
        "comics",
        "Karate",
        "cricket"
    ]
}

Response Body
{
    "message": "Updated preferences"
}

```

```
GET /news

Request Headers
Authorization : Bearer {token}

Response Body
{
    "data": [
        {
            "id": "bec0ef6f25241b8d0a0c3c0b4fcf97b7",
            "title": "Exclusive: Marty Fox says it's a matter of days until remaining Block homes sell",
            "description": "E﻿XCLUSIVE: The Block judge and real estate expert Marty Fox said it should be a matter of days until the t...",
            "content": "E XCLUSIVE: The Block judge and real estate expert Marty Fox said it should be a matter of days until the two houses that passed in at auction are sold.\nWhen asked about his confidence in Emma and Ben and Han and Can selling their houses Marty said: ... [2935 chars]",
            "url": "https://9now.nine.com.au/the-block/2025-auction-exclusive-marty-fox-real-estate-perspective-reaction-remaining-houses-sell/cdf74c11-2c07-4ea4-8263-5b27ed4e14d2",
            "image": "https://imageresizer.static9.net.au/dUZC4tdW8Gynb_g_vc8Cedm7VAA=/1200x628/smart/https%3A%2F%2Fprod.static9.net.au%2Ffs%2Fa8f7f6af-1c99-4f62-b5d1-f9a5e775e75e",
            "publishedAt": "2025-10-28T00:22:30Z",
            "lang": "en",
            "source": {
                "id": "41bac72f280e66f6fd880d830796dd84",
                "name": "9now.nine.com.au",
                "url": "https://9now.nine.com.au"
            }
        },
        ...
    ]
}
```

```
GET /news/search/:keyword

Request Headers
Authorization : Bearer {token}

Response Body
{
    "data": [
        {
            "id": "1190dadb70d941b31a164ea52d10d9f6",
            "title": "Warner Bros. Studio Notes Nearly Ruined One Of The Greatest Batman Movies Of All Time",
            "description": "Batman: Mask of the Phantasm is one of the best Batman movies ever made, so it's a good thing its directors didn't heed the feedback from WB's executives.",
            "content": "\"Batman: Mask of the Phantasm\" tells two intertwined stories out of chronological order. In the present, Batman (Kevin Conroy) is on the trail of the Phantasm (Stacy Keach), a Grim Reaper-themed murderer picking off Gotham's gangsters. Bruce Wayne's ... [5024 chars]",
            "url": "https://www.slashfilm.com/2002732/warner-bros-notes-almost-ruined-great-batman-movie-mask-of-the-phantasm/",
            "image": "https://www.slashfilm.com/img/gallery/warner-bros-studio-notes-nearly-ruined-one-of-the-greatest-batman-movies-of-all-time/l-intro-1760971027.jpg",
            "publishedAt": "2025-10-28T00:45:00Z",
            "lang": "en",
            "source": {
                "id": "7d8d848ed4cec8cd6482520e41da2232",
                "name": "/FILM",
                "url": "https://www.slashfilm.com",
                "country": "us"
            }
        },
    ]
}

```
