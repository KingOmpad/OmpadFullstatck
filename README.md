# 📝 Note It - Digital Notebook

A modern, full-stack note-taking web application built with React, Node.js, Express, and MySQL. Features a beautiful, responsive UI with real-time search and full CRUD operations.

## ✨ Features

- **📱 Responsive Design**: Works perfectly on desktop, tablet, and mobile devices
- **🔍 Real-time Search**: Find notes instantly with live search functionality
- **✏️ Rich Text Editing**: Create and edit notes with a clean, intuitive interface
- **🗂️ Organized Notes**: View all your notes in a beautiful grid layout
- **⚡ Fast Performance**: Optimized for speed with modern web technologies
- **🔒 Secure**: Built with security best practices and rate limiting
- **🐳 Docker Ready**: Easy deployment with Docker and Coolify support

## 🛠️ Tech Stack

### Frontend
- **React 18** - Modern UI library
- **Lucide React** - Beautiful icons
- **React Hot Toast** - Elegant notifications
- **CSS3** - Custom responsive styling

### Backend
- **Node.js** - JavaScript runtime
- **Express.js** - Web framework
- **MySQL2** - Database driver
- **Helmet** - Security middleware
- **CORS** - Cross-origin resource sharing
- **Rate Limiting** - API protection

### Database
- **MySQL 8.0** - Relational database
- **Connection Pooling** - Optimized database connections

### Deployment
- **Docker** - Containerization
- **Coolify** - Easy deployment platform
- **Docker Compose** - Multi-container orchestration

## 🚀 Quick Start

### Prerequisites
- Node.js 18+ 
- MySQL 8.0+
- Docker (optional, for containerized deployment)

### Local Development

1. **Clone the repository**
   ```bash
   git clone <your-repo-url>
   cd note-it-app
   ```

2. **Install dependencies**
   ```bash
   npm run install-all
   ```

3. **Set up environment variables**
   ```bash
   # Copy the example environment file
   cp env.example .env
   
   # Edit .env with your database credentials
   DB_HOST=localhost
   DB_USER=your_mysql_user
   DB_PASSWORD=your_mysql_password
   DB_NAME=noteit_db
   ```

4. **Set up MySQL database**
   ```sql
   CREATE DATABASE noteit_db;
   ```

5. **Start the development servers**
   ```bash
   npm run dev
   ```

   This will start:
   - Backend API on `http://localhost:5000`
   - Frontend React app on `http://localhost:3000`

### Docker Deployment

1. **Build and run with Docker Compose**
   ```bash
   docker-compose up -d
   ```

2. **Access the application**
   - App: `http://localhost:5000`
   - MySQL: `localhost:3306`

## 🐳 Coolify Deployment

### Method 1: Using Coolify Dashboard

1. **Connect your repository** to Coolify
2. **Set environment variables** in Coolify:
   ```
   DB_HOST=your_mysql_host
   DB_USER=your_mysql_user
   DB_PASSWORD=your_mysql_password
   DB_NAME=noteit_db
   DB_PORT=3306
   CLIENT_URL=https://your-domain.com
   ```

3. **Deploy** using the `coolify.yml` configuration

### Method 2: Manual Docker Deployment

1. **Build the Docker image**
   ```bash
   docker build -t noteit-app .
   ```

2. **Run with environment variables**
   ```bash
   docker run -d \
     --name noteit-app \
     -p 5000:5000 \
     -e DB_HOST=your_mysql_host \
     -e DB_USER=your_mysql_user \
     -e DB_PASSWORD=your_mysql_password \
     -e DB_NAME=noteit_db \
     noteit-app
   ```

## 📁 Project Structure

```
note-it-app/
├── client/                 # React frontend
│   ├── public/            # Static assets
│   ├── src/               # React source code
│   │   ├── App.js         # Main React component
│   │   ├── App.css        # Styles
│   │   └── index.js       # Entry point
│   └── package.json       # Frontend dependencies
├── server/                # Node.js backend
│   ├── index.js           # Express server
│   ├── package.json       # Backend dependencies
│   └── env.example        # Environment template
├── docker-compose.yml     # Docker orchestration
├── Dockerfile            # Container configuration
├── coolify.yml           # Coolify deployment config
├── init.sql              # Database initialization
└── README.md             # This file
```

## 🔧 API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/health` | Health check |
| GET | `/api/notes` | Get all notes |
| GET | `/api/notes/:id` | Get single note |
| POST | `/api/notes` | Create new note |
| PUT | `/api/notes/:id` | Update note |
| DELETE | `/api/notes/:id` | Delete note |

## 🗄️ Database Schema

```sql
CREATE TABLE notes (
    id INT AUTO_INCREMENT PRIMARY KEY,
    title VARCHAR(255) NOT NULL,
    content TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);
```

## 🔒 Security Features

- **Helmet.js** - Security headers
- **Rate Limiting** - API protection
- **CORS** - Cross-origin security
- **Input Validation** - Data sanitization
- **SQL Injection Protection** - Parameterized queries

## 🎨 UI Features

- **Modern Design** - Clean, professional interface
- **Responsive Layout** - Works on all screen sizes
- **Smooth Animations** - Delightful user experience
- **Dark/Light Theme** - Beautiful gradient backgrounds
- **Real-time Search** - Instant note filtering
- **Toast Notifications** - User feedback

## 📱 Responsive Design

The application is fully responsive and optimized for:
- **Desktop** (1200px+)
- **Tablet** (768px - 1199px)
- **Mobile** (320px - 767px)

## 🚀 Performance Optimizations

- **Connection Pooling** - Efficient database connections
- **React Optimization** - Minimal re-renders
- **Lazy Loading** - On-demand resource loading
- **Compressed Assets** - Optimized bundle sizes
- **Caching Headers** - Browser caching

## 🧪 Testing

```bash
# Run frontend tests
cd client && npm test

# Run backend tests (if implemented)
cd server && npm test
```

## 📊 Monitoring

The application includes:
- **Health Check Endpoint** - `/api/health`
- **Database Connection Monitoring** - Automatic reconnection
- **Error Logging** - Comprehensive error tracking
- **Performance Metrics** - Response time monitoring

## 🔄 Environment Variables

| Variable | Description | Default |
|----------|-------------|---------|
| `DB_HOST` | MySQL host | localhost |
| `DB_USER` | MySQL username | root |
| `DB_PASSWORD` | MySQL password | - |
| `DB_NAME` | Database name | noteit_db |
| `DB_PORT` | MySQL port | 3306 |
| `PORT` | Server port | 5000 |
| `NODE_ENV` | Environment | development |
| `CLIENT_URL` | Frontend URL | http://localhost:3000 |

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🆘 Support

If you encounter any issues:

1. Check the logs: `docker-compose logs`
2. Verify environment variables
3. Ensure MySQL is running
4. Check network connectivity

## 🔮 Future Enhancements

- [ ] User authentication
- [ ] Note categories/tags
- [ ] Rich text editor
- [ ] File attachments
- [ ] Note sharing
- [ ] Offline support
- [ ] Mobile app
- [ ] API documentation

---

**Built with ❤️ for modern note-taking**
