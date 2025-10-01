# 🚀 Coolify Deployment Guide for Note It App

This guide will help you deploy your Note It application using Coolify, a modern deployment platform.

## 📋 Prerequisites

- Coolify instance running
- MySQL database (can be hosted on Coolify or external)
- Git repository with your code

## 🗄️ Database Setup

### Option 1: MySQL on Coolify

1. **Create MySQL service in Coolify:**
   - Go to your Coolify dashboard
   - Click "New Resource" → "Database" → "MySQL"
   - Set the following:
     - **Name**: `noteit-mysql`
     - **Root Password**: Choose a strong password
     - **Database Name**: `noteit_db`
     - **User**: `noteit_user`
     - **Password**: Choose a strong password

2. **Note the connection details:**
   - Host: `noteit-mysql` (internal service name)
   - Port: `3306`
   - Database: `noteit_db`
   - User: `noteit_user`
   - Password: (the one you set)

### Option 2: External MySQL

If using an external MySQL database, ensure it's accessible from your Coolify instance and note the connection details.

## 🐳 Application Deployment

### Method 1: Using Docker Compose (Recommended)

1. **Create a new application in Coolify:**
   - Go to your Coolify dashboard
   - Click "New Resource" → "Application"
   - Choose "Docker Compose"

2. **Configure the application:**
   - **Name**: `noteit-app`
   - **Repository**: Your Git repository URL
   - **Branch**: `main` (or your preferred branch)
   - **Docker Compose File**: `docker-compose.yml`

3. **Set environment variables:**
   ```
   DB_HOST=noteit-mysql
   DB_USER=noteit_user
   DB_PASSWORD=your_mysql_password
   DB_NAME=noteit_db
   DB_PORT=3306
   NODE_ENV=production
   CLIENT_URL=https://your-domain.com
   ```

4. **Deploy:**
   - Click "Deploy" and wait for the build to complete

### Method 2: Using Dockerfile

1. **Create a new application in Coolify:**
   - Go to your Coolify dashboard
   - Click "New Resource" → "Application"
   - Choose "Dockerfile"

2. **Configure the application:**
   - **Name**: `noteit-app`
   - **Repository**: Your Git repository URL
   - **Branch**: `main`
   - **Dockerfile**: `Dockerfile`
   - **Port**: `5000`

3. **Set environment variables:**
   ```
   DB_HOST=your_mysql_host
   DB_USER=noteit_user
   DB_PASSWORD=your_mysql_password
   DB_NAME=noteit_db
   DB_PORT=3306
   NODE_ENV=production
   CLIENT_URL=https://your-domain.com
   ```

4. **Deploy:**
   - Click "Deploy" and wait for the build to complete

## 🔧 Environment Variables

Here are all the environment variables you need to configure:

### Required Variables
```bash
# Database Configuration
DB_HOST=noteit-mysql          # MySQL service name or external host
DB_USER=noteit_user           # MySQL username
DB_PASSWORD=your_password     # MySQL password
DB_NAME=noteit_db             # Database name
DB_PORT=3306                  # MySQL port

# Application Configuration
NODE_ENV=production           # Environment
PORT=5000                     # Application port
CLIENT_URL=https://your-domain.com  # Your app's public URL
```

### Optional Variables
```bash
# Coolify Specific
APP_PORT=5000                 # External port mapping
DOCKER_IMAGE=noteit-app:latest # Docker image name
```

## 🌐 Domain Configuration

1. **Set up your domain:**
   - In Coolify, go to your application settings
   - Add your domain name
   - Configure SSL certificate (Let's Encrypt recommended)

2. **Update CLIENT_URL:**
   - Set `CLIENT_URL` to your actual domain
   - Example: `https://notes.yourdomain.com`

## 🔍 Health Checks

The application includes health check endpoints:

- **Application Health**: `https://your-domain.com/api/health`
- **Database Health**: Automatically checked on startup

## 📊 Monitoring

### Logs
- View application logs in Coolify dashboard
- Check for any database connection errors
- Monitor application startup

### Database Monitoring
- Ensure MySQL service is running
- Check database connectivity
- Monitor connection pool usage

## 🚨 Troubleshooting

### Common Issues

1. **Database Connection Failed**
   ```
   Error: Database connection failed
   ```
   **Solution**: 
   - Verify `DB_HOST` is correct
   - Check if MySQL service is running
   - Verify credentials

2. **Application Won't Start**
   ```
   Error: Port 5000 already in use
   ```
   **Solution**:
   - Check if another service is using port 5000
   - Update `PORT` environment variable

3. **CORS Errors**
   ```
   Error: CORS policy blocked
   ```
   **Solution**:
   - Update `CLIENT_URL` to match your domain
   - Ensure HTTPS is configured correctly

### Debug Steps

1. **Check application logs:**
   ```bash
   # In Coolify dashboard, go to your app → Logs
   ```

2. **Verify environment variables:**
   - Go to your app settings in Coolify
   - Check all environment variables are set correctly

3. **Test database connection:**
   - Use Coolify's database management tools
   - Verify the database is accessible

## 🔄 Updates and Maintenance

### Updating the Application

1. **Push changes to your repository**
2. **In Coolify dashboard:**
   - Go to your application
   - Click "Redeploy"
   - Wait for the new build to complete

### Database Migrations

If you need to update the database schema:

1. **Connect to your MySQL database**
2. **Run the migration SQL:**
   ```sql
   -- Add any new columns or tables
   ALTER TABLE notes ADD COLUMN new_field VARCHAR(255);
   ```

### Backup Strategy

1. **Database Backups:**
   - Set up automated backups in Coolify
   - Or use external backup solutions

2. **Application Backups:**
   - Your code is in Git (already backed up)
   - Environment variables are stored in Coolify

## 📈 Scaling

### Horizontal Scaling

1. **Multiple Instances:**
   - In Coolify, increase the number of replicas
   - Ensure your database can handle multiple connections

2. **Load Balancing:**
   - Coolify handles load balancing automatically
   - Configure sticky sessions if needed

### Vertical Scaling

1. **Resource Limits:**
   - Increase CPU and memory limits in Coolify
   - Monitor resource usage

## 🔒 Security Considerations

1. **Environment Variables:**
   - Never commit `.env` files to Git
   - Use Coolify's secure environment variable storage

2. **Database Security:**
   - Use strong passwords
   - Enable SSL for database connections
   - Restrict database access to application only

3. **Application Security:**
   - Keep dependencies updated
   - Use HTTPS in production
   - Configure proper CORS settings

## 📞 Support

If you encounter issues:

1. **Check Coolify documentation**
2. **Review application logs**
3. **Verify environment variables**
4. **Test database connectivity**

## 🎉 Success!

Once deployed, your Note It application will be available at your configured domain with:
- ✅ Full CRUD operations for notes
- ✅ Real-time search functionality
- ✅ Responsive design
- ✅ Secure database connections
- ✅ Production-ready configuration

Your digital notebook is now live! 🚀
