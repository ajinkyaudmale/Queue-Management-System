# Queue Management Application

A modern, responsive queue management system built with React and Vite. This application allows users to efficiently manage customer queues by adding new customers, tracking their service status, and processing requests in real-time.

## Features

- **Add to Queue**: Add customers with their names and select from three service types:
  - Consultant
  - Payment
  - Support
- **Queue Tracking**: View all customers currently in the queue with their details
- **Status Management**: Update customer status through three stages:
  - Waiting
  - Processing
  - Completed
- **Customer Removal**: Remove completed or unwanted customers from the queue
- **Responsive UI**: Dark-themed interface with a modern, clean design using Tailwind CSS
- **Real-time Updates**: Instant synchronization between adding customers and viewing the queue

## Tech Stack

- **React 19.1.1** - UI library
- **Vite 7.1.7** - Build tool and dev server
- **Tailwind CSS 4.1.18** - Utility-first CSS framework
- **ESLint** - Code quality and linting

## Project Structure

```
├── src/
│   ├── Components/
│   │   ├── AddToQueue.jsx      # Form component for adding customers
│   │   └── CurrentQueue.jsx    # Display and manage queue items
│   ├── App.jsx                 # Main application component
│   ├── App.css                 # Application styles
│   ├── index.css               # Global styles
│   └── main.jsx                # Entry point
├── public/                      # Static assets
├── index.html                  # HTML template
├── vite.config.js              # Vite configuration
├── eslint.config.js            # ESLint configuration
└── package.json                # Project dependencies
```

## Getting Started

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn

### Installation

1. Clone the repository:

```bash
git clone <repository-url>
cd Framer\ Project
```

2. Install dependencies:

```bash
npm install
```

### Development

Start the development server with hot module replacement:

```bash
npm run dev
```

The application will be available at `http://localhost:5173` (or the port specified by Vite)

### Building

Build the project for production:

```bash
npm run build
```

This creates an optimized build in the `dist/` directory.

### Preview

Preview the production build locally:

```bash
npm run preview
```

### Linting

Check code quality:

```bash
npm run lint
```

## How to Use

1. **Adding a Customer**:

   - Enter the customer's name in the input field
   - Select a service type from the dropdown
   - Click "Submit" to add them to the queue

2. **Managing the Queue**:
   - View all customers in the "Current Queue" section
   - Each customer shows their name, service type, and current status
   - Use the action buttons to manage customers:
     - **Process**: Changes status to "Processing"
     - **Complete**: Changes status to "Completed"
     - **Remove**: Removes the customer from the queue

## Component Details

### AddToQueue.jsx

Handles customer input and form submission. Validates that both name and service are provided before adding to the queue.

### CurrentQueue.jsx

Displays all queued customers in a scrollable list. Provides buttons to update customer status or remove them from the queue.

### App.jsx

Main component that manages the application state and coordinates data flow between components.

## Styling

The application uses Tailwind CSS for styling with a dark theme featuring:

- Dark background (`bg-zinc-900`)
- Blue accent colors for headers and highlights
- Gray tones for cards and containers
- Responsive flexbox layouts

## Future Enhancements

- Add customer wait time tracking
- Implement priority levels
- Add customer notifications
- Local storage persistence
- Service time analytics
- Customer search and filtering

## License

This project is open source and available under the MIT License.

## Support

For issues or questions, please open an issue in the repository.
