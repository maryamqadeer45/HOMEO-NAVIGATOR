# Haris Homeopathic Clinic Website

A professional, responsive website for Haris Homeopathic Clinic built with React.js, Firebase, and Tailwind CSS.

## 🌟 Features

- **Professional Design**: Modern, clean, and responsive design optimized for all devices
- **Complete Clinic Website**: Homepage, About, Services, Contact, Consultation booking, Testimonials, Blog, and more
- **Firebase Integration**: Real-time appointment booking and data management
- **Responsive Layout**: Mobile-first design that works on all screen sizes
- **Interactive Components**: Smooth animations and user-friendly interface
- **SEO Optimized**: Meta tags and structured content for better search visibility

## 🚀 Pages Included

- **Homepage**: Hero section, services overview, testimonials, and call-to-action
- **About**: Doctor profile, clinic history, mission, and values
- **Services**: Detailed treatment services with pricing and features
- **Consultation**: Online appointment booking with Firebase integration
- **Contact**: Contact information, map, and contact form
- **Testimonials**: Patient success stories and reviews
- **Blog**: Health articles and educational content
- **Conditions**: Comprehensive list of treatable conditions
- **Education**: Courses and educational resources
- **FAQ**: Frequently asked questions with expandable answers
- **Store**: Homeopathic products and remedies

## 🛠️ Technologies Used

- **React.js 19.1.1**: Modern React with hooks and functional components
- **React Router DOM 7.8.2**: Client-side routing
- **Firebase 12.2.1**: Backend services and database
- **Tailwind CSS 4.1.12**: Utility-first CSS framework
- **Framer Motion 12.23.12**: Smooth animations and transitions
- **React i18next**: Internationalization support

## 📦 Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd haris-homeopathic-clinic
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up Firebase**
   - Create a Firebase project at [Firebase Console](https://console.firebase.google.com/)
   - Enable Firestore Database
   - Copy your Firebase config to `src/firebase/firebaseConfig.js`
   - Set up Firestore security rules for your collections

4. **Start the development server**
   ```bash
   npm start
   ```

5. **Open your browser**
   Navigate to `http://localhost:3000`

## 🔧 Configuration

### Firebase Setup

1. Create a new Firebase project
2. Enable Firestore Database
3. Update `src/firebase/firebaseConfig.js` with your Firebase configuration:

```javascript
const firebaseConfig = {
  apiKey: "your-api-key",
  authDomain: "your-project.firebaseapp.com",
  projectId: "your-project-id",
  storageBucket: "your-project.appspot.com",
  messagingSenderId: "your-sender-id",
  appId: "your-app-id"
};
```

### Firestore Collections

The app uses the following Firestore collections:
- `appointments`: Patient appointment bookings
- `consultations`: Consultation requests
- `testimonials`: Patient testimonials
- `blog`: Blog posts and articles

## 🚀 Deployment

### Deploy to Firebase Hosting

1. **Install Firebase CLI**
   ```bash
   npm install -g firebase-tools
   ```

2. **Login to Firebase**
   ```bash
   firebase login
   ```

3. **Initialize Firebase in your project**
   ```bash
   firebase init hosting
   ```

4. **Build the project**
   ```bash
   npm run build
   ```

5. **Deploy**
   ```bash
   firebase deploy
   ```

### Deploy to Netlify

1. **Build the project**
   ```bash
   npm run build
   ```

2. **Deploy the `build` folder to Netlify**

### Deploy to Vercel

1. **Install Vercel CLI**
   ```bash
   npm install -g vercel
   ```

2. **Deploy**
   ```bash
   vercel
   ```

## 📱 Responsive Design

The website is fully responsive and optimized for:
- Mobile devices (320px and up)
- Tablets (768px and up)
- Desktop (1024px and up)
- Large screens (1280px and up)

## 🎨 Customization

### Colors
The website uses a green and blue color scheme. To change colors, update the Tailwind CSS classes throughout the components.

### Content
- Update clinic information in the respective page components
- Modify services, testimonials, and other content as needed
- Add your own images and media

### Styling
- Modify `src/App.css` for global styles
- Update Tailwind classes in components for specific styling
- Add custom CSS classes as needed

## 📊 Performance

- Optimized images and assets
- Lazy loading for better performance
- Efficient React components with proper state management
- Firebase integration for fast data loading

## 🔒 Security

- Firebase security rules for data protection
- Form validation and sanitization
- Secure appointment booking system

## 📞 Support

For support or questions about this website template, please contact:
- Email: info@harisclinic.com
- Phone: 03006620186

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Submit a pull request

## 📈 Future Enhancements

- Online payment integration
- Patient portal
- Video consultation features
- Multi-language support
- Advanced search functionality
- Appointment management system

---

**Built with ❤️ for Haris Homeopathic Clinic**