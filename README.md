ABC Bank Authentication App (Keycloakify Starter)

A modern, secure authentication UI for banking applications, built with Keycloakify and React. This project provides a beautiful, accessible login, registration, and required actions flow, ready to integrate with your Keycloak server.

Features

1. Custom Welcome Page for first-time visitors
2. Modern Login & Registration with validation and error feedback
3. Terms & Conditions acceptance during registration
4. Support for Keycloak Required Actions (update password, accept terms, etc.)
5. Responsive, Accessible UI styled for banking
6. Easy Theming with CSS overrides
7. Ready for Keycloak 26.x+

Quick Start

git clone https://github.com/your-org/abc-bank-auth-app.git
cd abc-bank-auth-app
yarn install   # or npm install

Local Development

yarn dev

Build Keycloak Theme

npm run build-keycloak-theme


Authentication Flow

1. Welcome Page → Login or Register
2. Register → On success, redirected to Login
3. Login → On success, routed to dashboard (handled by your app)
4. Required Actions (if enabled): Update Password, Accept Terms, etc.
5. Error & Info Pages for user feedback

Project Structure

src/
  kc.gen.tsx           # Keycloakify auto-generated entry
  main.tsx             # App entrypoint
  login/
    KcPage.tsx         # Main Keycloak page router
    pages/
      Welcome.tsx      # Welcome/Landing page
      Login.tsx        # Login form
      Register.tsx     # Registration form
      Terms.tsx        # Terms acceptance
      Info.tsx         # Info/success page
      Error.tsx        # Error page
      ...              # Other required actions
    main.css           # Custom theme styles
dist_keycloak/         # Built theme for Keycloak


Keycloak Integration

1. Build the theme:
npm run build-keycloak-theme
2. Copy the contents of keycloakify-starter to your Keycloak server’s themes directory.
3. In Keycloak Admin, set your realm’s Login Theme to keycloakify-starter.
4. Adjust required actions and registration flow in Keycloak as needed.

Customization

Edit main.css for branding and style changes.
Update React components in pages for custom logic or UI.

License
MIT

