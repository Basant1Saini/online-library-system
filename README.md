# 📚 Online Library System

> A modern, responsive web application for managing and browsing books, built with React, Redux, and React Router.

![React](https://img.shields.io/badge/React-19.1.1-blue.svg)
![Redux](https://img.shields.io/badge/Redux-5.0.1-purple.svg)
![React Router](https://img.shields.io/badge/React%20Router-7.7.1-red.svg)
![License](https://img.shields.io/badge/License-MIT-green.svg)

## 🚀 Quick Start

```bash
# Clone the repository
git clone https://github.com/your-username/online-library-system.git

# Navigate to project directory
cd online-library-system

# Install dependencies
npm install

# Start development server
npm start
```

The application will be available at **http://localhost:3003**

## 📋 Table of Contents

- [Features](#-features)
- [Demo](#-demo)
- [Tech Stack](#-tech-stack)
- [Project Structure](#-project-structure)
- [Installation](#-installation)
- [Usage](#-usage)
- [API Endpoints](#-api-endpoints)
- [Contributing](#-contributing)
- [License](#-license)

## ✨ Features

### 🏠 **Home Page**
- Welcome message with professional branding
- Interactive book category navigation (Fiction, Non-Fiction, Sci-Fi)
- Popular books showcase with quick access links
- Responsive navigation bar

### 📖 **Browse Books**
- **Dynamic Category Filtering**: Filter books by category via URL routing (`/books/:category`)
- **Smart Search**: Real-time search functionality by title and author
- **Book Cards**: Professional card-based layout with book details
- **Book Information**: Title, author, category, and rating display
- **View Details**: Direct links to individual book pages
- **Empty States**: User-friendly messages when no books match criteria
- **Results Counter**: Shows number of books found

### 📚 **Book Management**
- Individual book detail pages
- Add new books functionality
- Redux state management for book data
- Persistent book collection

### 🎨 **User Experience**
- Modern, clean UI design
- Responsive layout for all devices
- Intuitive navigation with hover effects
- Professional styling and typography
- Loading states and error handling

## 🎥 Demo

### Home Page
- Landing page with welcome message
- Book categories: Fiction, Non-Fiction, Sci-Fi
- Popular books showcase
- Navigation: Home, Browse Books, Add Book

### Browse Books Page
- Filter by category: `/books/fiction`, `/books/non-fiction`, `/books/sci-fi`
- Search by title or author
- View all books: `/books`
- Professional book cards with ratings

## 🛠 Tech Stack

- **Frontend Framework**: React 19.1.1
- **State Management**: Redux 5.0.1 + React-Redux 9.2.0
- **Routing**: React Router DOM 7.7.1
- **Styling**: Inline Styles (CSS-in-JS)
- **Build Tool**: Create React App
- **Testing**: Jest + React Testing Library

## 📁 Project Structure

```
online-library-system/
├── public/
│   ├── index.html
│   └── ...
├── src/
│   ├── components/
│   │   ├── Header.js          # Navigation component
│   │   ├── BookCard.js        # Book display component
│   │   └── AddBookForm.js     # Book creation form
│   ├── pages/
│   │   ├── HomePages.js       # Landing page
│   │   ├── BrowseBooksPage.js # Book browsing & search
│   │   ├── BookDetailsPage.js # Individual book details
│   │   ├── AddBookPage.js     # Add new book
│   │   └── NotFoundPage.js    # 404 error page
│   ├── redux/
│   │   ├── store.js           # Redux store configuration
│   │   ├── reducers.js        # Action type definitions
│   │   └── actions.js         # Action creators
│   ├── App.js                 # Main app component
│   ├── App.css                # Global styles
│   └── index.js               # App entry point
├── package.json
└── README.md
```

## 💾 Installation

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn package manager

### Step-by-Step Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/your-username/online-library-system.git
   cd online-library-system
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start development server**
   ```bash
   npm start
   ```

4. **Open your browser**
   Navigate to `http://localhost:3003`

## 🔧 Usage

### Available Scripts

| Command | Description |
|---------|-------------|
| `npm start` | Runs the app in development mode |
| `npm test` | Launches the test runner |
| `npm run build` | Builds the app for production |
| `npm run eject` | Ejects from Create React App (⚠️ irreversible) |

### Navigation Routes

| Route | Description |
|-------|-------------|
| `/` | Home page with categories and popular books |
| `/books` | Browse all books |
| `/books/:category` | Filter books by category (fiction, non-fiction, sci-fi) |
| `/book/:id` | Individual book details page |
| `/add-book` | Add new book form |
| `*` | 404 Not Found page |

### Sample Book Data

The application comes with 18 pre-loaded books featuring prominent Indian authors across three categories:

- **Fiction**: The White Tiger (Aravind Adiga), Midnight's Children (Salman Rushdie), The God of Small Things (Arundhati Roy), A Suitable Boy (Vikram Seth), Train to Pakistan (Khushwant Singh), The Guide (R.K. Narayan)
- **Non-Fiction**: The Discovery of India (Jawaharlal Nehru), India After Gandhi (Ramachandra Guha), The Argumentative Indian (Amartya Sen), An Era of Darkness (Shashi Tharoor), Nine Lives (William Dalrymple), My Story (Kamala Das)
- **Sci-Fi**: The Calcutta Chromosome (Amitav Ghosh), The Immortals of Meluha (Amish Tripathi), The Secret of the Nagas (Amish Tripathi), River of Gods (Ian McDonald), The Rozabal Line (Ashwin Sanghi), Sultana's Dream (Rokeya Sakhawat Hossain)

## 🔍 API Endpoints

This is a client-side application using Redux for state management. No backend API is required.

### Redux Actions
- `ADD_BOOK`: Adds a new book to the collection

### State Structure
```javascript
{
  books: [
    {
      id: number,
      title: string,
      author: string,
      category: string,
      description: string,
      rating: number
    }
  ]
}
```

## 🚀 Deployment

### Build for Production
```bash
npm run build
```

This creates a `build` folder with optimized production files.

### Deploy to Popular Platforms
- **Netlify**: Drag and drop the `build` folder
- **Vercel**: Connect your GitHub repository
- **GitHub Pages**: Use `gh-pages` package
- **Heroku**: Add buildpack for static sites

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

### Development Guidelines
- Follow React best practices
- Use meaningful commit messages
- Add tests for new features
- Update documentation as needed

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- Built with [Create React App](https://create-react-app.dev/)
- Icons and styling inspiration from modern web design patterns
- Sample book data curated from popular literature

## 📞 Support

If you have any questions or run into issues, please:
1. Check the [Issues](https://github.com/your-username/online-library-system/issues) page
2. Create a new issue if your problem isn't already listed
3. Provide detailed information about your environment and the issue

---

**Made with ❤️ using React, Redux, and React Router**
