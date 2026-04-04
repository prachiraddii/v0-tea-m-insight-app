# TeaM INSIGHT - Stray Animal Management System

A comprehensive stray animal management system designed for hostels and institutions to report, track, and manage stray animal incidents with intelligent risk assessment.

## Features

### 🎯 Smart Risk Assessment
- Automatic classification of animal behavior into High, Medium, and Low risk levels
- Aggressive behavior flagged as High Risk
- Injured animals marked as Medium Risk
- Routine sightings as Low Risk

### 📍 Location Tracking
- GPS-based incident mapping
- Address entry for incidents
- Heatmap visualization showing incident density by location
- Real-time location capture for reports

### 👥 Role-Based Access Control
Five user roles with tailored dashboards:
- **Student**: Can submit reports and view dashboards
- **Warden**: Manages incidents and oversees operations
- **Security**: Handles dangerous animal incidents
- **Maintenance**: Performs cleanup and safety tasks
- **Admin**: Full analytics and system management access

### 📊 Real-Time Analytics (Admin Only)
- Comprehensive dashboard with statistics
- Risk distribution pie chart
- Status overview bar chart
- Animal type distribution analysis
- Incident timeline visualization
- Active location heatmap
- Recent incident activity log

### 🔔 Incident Management
- Create, track, and update incident status (Pending → In Progress → Resolved)
- Filter reports by status, risk level, and animal type
- Detailed incident information with timestamps
- User role tracking for accountability

## How to Use

### 1. Getting Started
- Visit the home page and click "Get Started"
- Sign in with your name, email, and role
- Choose from Student, Warden, Security, Maintenance, or Admin

### 2. Submitting a Report
1. Click "+ New Report" from the dashboard
2. Select the animal type (Dog, Cat, Monkey, Cow, Goat, Bird, Other)
3. Describe the behavior observed
4. Capture location using GPS or enter address manually
5. Add any additional details
6. Submit the report

The system automatically assigns a risk level based on the behavior description:
- Aggressive, Attack, Bite, Dangerous → High Risk
- Injured, Hurt, Bleeding, Limping → Medium Risk
- Everything else → Low Risk

### 3. Managing Incidents (Dashboard)
- View all reports with filtering options
- Filter by Status: Pending, In Progress, Resolved
- Filter by Risk Level: High, Medium, Low
- Filter by Animal Type
- Update incident status as situations change
- Track incidents from report to resolution

### 4. Analytics (Admin Only)
- Access admin panel for comprehensive insights
- View risk distribution across all incidents
- Track incident resolution rates
- Identify hotspot locations
- Monitor animal types most commonly reported
- Analyze incident trends over time
- Review recent activity and heatmap data

## Data Storage

- Reports are stored in browser's localStorage
- All data persists across sessions
- User session information stored securely
- No external database required for demonstration

## Safety Guidelines

- Maintain safe distance from animals
- Do not attempt to feed or provoke animals
- Report immediately if aggressive behavior is observed
- Provide clear location details for incident response
- Include identifying features in descriptions

## Risk Levels Explained

- **High Risk (Red)**: Aggressive animals that may pose immediate danger
- **Medium Risk (Amber)**: Injured or distressed animals needing care
- **Low Risk (Green)**: Normal wildlife or routine sightings

## Role-Specific Workflows

### Student
- Submit incident reports
- View personal and community reports
- Track submitted incidents
- Access safety guidelines

### Warden
- Manage residential incidents
- Oversee report status
- Coordinate with other roles
- Track incident resolution

### Security
- Handle dangerous animal incidents
- Prioritize high-risk reports
- Manage emergency situations
- Coordinate response

### Maintenance
- Execute cleanup operations
- Follow up resolved incidents
- Support incident resolution
- Document completed tasks

### Admin
- Access all analytics
- View comprehensive statistics
- Identify incident hotspots
- Generate insights
- Monitor system performance

## Technical Details

- Built with Next.js 16 and React 19
- Styled with Tailwind CSS 4
- Uses shadcn/ui components
- Glass morphism design aesthetic
- Orange theme (#FF8C42, #FFB347)
- Responsive mobile-first design
- Toast notifications via Sonner
- Charts via Recharts

## Browser Requirements

- Modern browser with localStorage support
- Geolocation support for GPS features (optional)
- JavaScript enabled

## Notes

This is a demonstration system. In a production environment, data would be stored in a secure database with proper authentication and authorization controls.
