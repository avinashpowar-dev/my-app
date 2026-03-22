# React + OpenAPI Project

A modern React application with integrated OpenAPI-based API client, built with Create React App and Express.js backend server.

## Project Overview

This project demonstrates a full-stack React application with type-safe API integration using OpenAPI schemas.

### Technologies Used

**Frontend:**
- React 19.2.4 - UI library
- Create React App - Build tooling and development environment
- TanStack React Query - Data fetching and state management
- OpenAPI-TypeScript - Type generation from OpenAPI schemas
- OpenAPI-React-Query - React Query integration with OpenAPI
- React Testing Library - Component testing

**Backend:**
- Express.js 5.2.1 - Server framework
- CORS - Cross-origin resource sharing

**Tools:**
- TypeScript - Type safety
- OpenAPI schema - API definition (my-schema.yaml)

## Getting Started

### Prerequisites

- Node.js (v14 or higher)
- npm or yarn

### Installation

1. Clone or navigate to the project directory
2. Install dependencies:
```bash
npm install
```

## Running the Application

### Step 1: Start the Backend API Server

In one terminal window, run:
```bash
node server.js
```

The API server will start on `http://localhost:3001`

### Step 2: Start the React Development Server

In another terminal window, run:
```bash
npm start
```

The React application will automatically open in your browser at `http://localhost:3000`

The page will reload when you make changes, and you'll see any lint errors in the console.

### Step 3: Generate API Types (Optional)

If you update the OpenAPI schema, regenerate TypeScript types:
```bash
npm run generate:api
```

This command reads `my-schema.yaml` and generates type definitions in `src/lib/api/schema.d.ts`

## Available Scripts

### `npm start`

Runs the app in development mode.\
Open [http://localhost:3000](http://localhost:3000) to view it in your browser.\
The page reloads on changes and displays lint errors in the console.

### `npm test`

Launches the test runner in interactive watch mode.\
See the [testing documentation](https://facebook.github.io/create-react-app/docs/running-tests) for more information.

### `npm run build`

Builds the app for production to the `build` folder.\
Correctly bundles React in production mode and optimizes the build for best performance.\
The build is minified with hashes in filenames and is ready to be deployed.

See the [deployment guide](https://facebook.github.io/create-react-app/docs/deployment) for more information.

### `npm run generate:api`

Generates TypeScript type definitions from the OpenAPI schema (`my-schema.yaml`).\
Output file: `src/lib/api/schema.d.ts`

### `npm run eject`

**⚠️ Note: this is a one-way operation. Once you `eject`, you can't go back!**

This command removes the Create React App dependency and ejects all configuration files and dependencies so you have full control. Use only if you need custom webpack, Babel, or ESLint configuration.

## Learn More

You can learn more in the [Create React App documentation](https://facebook.github.io/create-react-app/docs/getting-started).

To learn React, check out the [React documentation](https://reactjs.org/).

### Code Splitting

This section has moved here: [https://facebook.github.io/create-react-app/docs/code-splitting](https://facebook.github.io/create-react-app/docs/code-splitting)

### Analyzing the Bundle Size

This section has moved here: [https://facebook.github.io/create-react-app/docs/analyzing-the-bundle-size](https://facebook.github.io/create-react-app/docs/analyzing-the-bundle-size)

### Making a Progressive Web App

This section has moved here: [https://facebook.github.io/create-react-app/docs/making-a-progressive-web-app](https://facebook.github.io/create-react-app/docs/making-a-progressive-web-app)

### Advanced Configuration

This section has moved here: [https://facebook.github.io/create-react-app/docs/advanced-configuration](https://facebook.github.io/create-react-app/docs/advanced-configuration)

### Deployment

This section has moved here: [https://facebook.github.io/create-react-app/docs/deployment](https://facebook.github.io/create-react-app/docs/deployment)

### `npm run build` fails to minify

This section has moved here: [https://facebook.github.io/create-react-app/docs/troubleshooting#npm-run-build-fails-to-minify](https://facebook.github.io/create-react-app/docs/troubleshooting#npm-run-build-fails-to-minify)
