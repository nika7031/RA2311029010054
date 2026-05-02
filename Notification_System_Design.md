# Stage 1

## Priority Notification System

The system prioritizes notifications based on importance and recency.

Priority order:

1. Placement
2. Result
3. Event

Notifications are fetched from the API and sorted according to priority before rendering.

Unread notifications are visually distinguished from read notifications using frontend state management.

Only top notifications are displayed initially to improve usability and reduce clutter.

## Logging Middleware

A reusable logging middleware was implemented using Axios.

The middleware sends logs to the evaluation logging API and records:

* frontend stack
* log level
* package/module
* descriptive messages

## Stage 2 Features

The application was enhanced using React and Material UI.

Features implemented:

* Responsive UI
* Pagination
* Notification filtering
* Read/unread notification handling
* Priority-based rendering
* Mobile responsiveness
* API integration
* Logging integration

## Efficiency

To maintain efficiency:

* notifications are sorted immediately after fetching
* pagination limits rendering load
* filtering minimizes unnecessary rendering

## Technologies Used

* React.js
* Axios
* Material UI
* JavaScript
