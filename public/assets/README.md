# Mobile App & Project Screenshots Folder

You can add multi-screen images for your React Native mobile apps and web projects here!

## How to add screenshots for your app:

1. Create a folder for your project (e.g., `public/assets/MyCoolApp/`).
2. Add your mobile app screen images inside that folder:
   - `screen1.png` (Home / Main Screen)
   - `screen2.png` (Search / Product Catalog)
   - `screen3.png` (Checkout / Profile)
3. Open `src/data/projects.js` and add or edit your project entry:

```javascript
{
  id: 'my-cool-app',
  title: 'My Cool React Native App',
  category: 'mobile',
  categoryLabel: 'Mobile App (iOS & Android)',
  description: 'Full description of what the app does...',
  image: '/assets/MyCoolApp/screen1.png',
  screens: [
    {
      title: 'Main Dashboard',
      image: '/assets/MyCoolApp/screen1.png',
      desc: 'Description of screen 1'
    },
    {
      title: 'App Screen 2',
      image: '/assets/MyCoolApp/screen2.png',
      desc: 'Description of screen 2'
    }
  ],
  tags: ['React Native', 'Redux', 'iOS', 'Android'],
  liveUrl: '',
  githubUrl: 'https://github.com/shahmeerRabbani/my-cool-app',
  featured: true
}
```

The portfolio website will automatically render the screens inside a sleek iPhone mobile mockup modal slider!
