# TeaM INSIGHT - Quick Start Guide

## Welcome to TeaM INSIGHT!

This is a comprehensive stray animal management system for hostels and institutions. Follow this guide to get started.

## Step 1: Sign In

1. Open the app and click "Sign In"
2. Enter your full name and email
3. Select your role:
   - **Student**: Standard user access
   - **Warden**: Hostel management role
   - **Security**: Handles dangerous incidents
   - **Maintenance**: Operational support
   - **Admin**: Full system access with analytics
4. Click "Sign In"

## Step 2: Explore the Dashboard

After signing in, you'll see your dashboard with:
- **Statistics Cards**: Total reports, pending items, in-progress, resolved, and high-risk counts
- **Filter Section**: Filter reports by status, risk level, and animal type
- **Reports List**: View all submitted reports with details

Click "+ New Report" to submit an incident.

## Step 3: Submit a Report

1. Click "+ New Report"
2. Fill in the form:
   - **Animal Type**: Select from Dog, Cat, Monkey, Cow, Goat, Bird, or Other
   - **Behavior**: Describe what the animal is doing (e.g., "Aggressive", "Injured", "Wandering")
   - **Location**: Click "Get Current Location" or enter an address
   - **Details**: Add any additional information
3. Click "Submit Report"

### Risk Classification (Automatic)

The system automatically assigns risk levels:
- **High Risk** (Red): Aggressive, Attack, Bite, Dangerous
- **Medium Risk** (Amber): Injured, Hurt, Bleeding, Limping
- **Low Risk** (Green): Everything else

## Step 4: Manage Incidents

From the dashboard, you can:
- **View Reports**: See all incident details including location, behavior, and status
- **Filter Reports**: Use status, risk level, and animal type filters
- **Update Status**: Change incident status from Pending → In Progress → Resolved

## Step 5: Access Admin Analytics (Admin Role Only)

If you're logged in as Admin:
1. Click the "Go to Admin" link or navigate to `/admin`
2. View comprehensive analytics:
   - Risk distribution pie chart
   - Status overview bar chart
   - Animal type distribution
   - Incident timeline
   - Location heatmap with risk zones
   - Recent activity log

## Demo Data

To test the system:
1. Submit a few reports with different animal types and behaviors
2. Mark some as "In Progress" and "Resolved"
3. View the analytics dashboard to see the visualizations

## Keyboard Shortcuts

- **Cmd/Ctrl + K**: Open command menu
- **Click Logout**: Sign out and return to home

## Browser Storage

All data is stored locally in your browser. No external server or database is used in this demonstration.

## Tips & Tricks

- Use the GPS button to get precise location coordinates
- Include specific behaviors to get accurate risk classifications
- Update incident status as situations change
- Use filters to find specific incidents quickly
- Check the admin analytics for system-wide insights

## Troubleshooting

**"Please fill in all required fields"**
- Ensure you've selected an animal type, entered behavior, set a location, and added an address

**Location not capturing**
- Make sure your browser has geolocation permissions enabled
- Try entering the address manually instead

**Can't see reports**
- Check your filters aren't hiding all reports
- Click "Reset Filters" to clear all filters

**Admin page shows "Access Denied"**
- Make sure you're logged in as Admin role
- Log out and sign in again with Admin role

## Next Steps

- Explore all roles to see different perspectives
- Try different animal types and behaviors
- Create multiple reports and test filtering
- Check the admin analytics for comprehensive insights
- Read APP_GUIDE.md for detailed feature documentation

## Support

For more detailed information, see APP_GUIDE.md in the project root.

Enjoy using TeaM INSIGHT!
