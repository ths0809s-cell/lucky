
# Project Blueprint: Guardian Spirit Finder

## Overview

This project is a web application that allows users to find their unique "guardian spirit" from a vast collection of world mythologies and beliefs, based on their date of birth and country of origin. The goal is to create a highly engaging, personalized, and unpredictable experience that can be monetized through advertising. The application is designed to be fully responsive.

## Design and Features

### Visual Design

*   **Theme:** Mystical and global, with a dark background, vibrant, contrasting colors, and culturally diverse visual elements.
*   **Layout:** A centered, single-column, responsive layout.
*   **Typography:** Expressive fonts that evoke a sense of mythology and ancient wisdom.

### Features

*   **User Input:** Includes a date picker (year, month, day) and a dropdown menu for selecting a specific mythology (e.g., Greek, Norse) or all mythologies for a random result.
*   **Guardian Spirit Algorithm:** An algorithm that uses the user's full birthdate to generate a unique index. This index is used to select a specific deity from the chosen mythology's list.
*   **Diverse and Complex God Database:** A comprehensive collection of deities from various mythologies. Crucially, this database includes not just benevolent gods, but also ambiguous, dark, and even malevolent figures to make the results more surprising and multifaceted.
*   **Result Display:** A visually rich display for the resulting deity, featuring an image, name, origin, and a detailed description of their dual nature and symbolism, encapsulated in a Web Component.
*   **Content-Rich:** Includes introductory content about world mythologies and static pages ("About Us," "Privacy Policy") to provide value and build trust.

## Current Plan

1.  **Update `index.html`:** Add an "All Mythologies (Random)" option to the country dropdown for more choice.
2.  **Update `main.js`:**
    *   **Modify `getGuardianSpirit` Logic:** The function will now be exclusive. If a user picks "Greek," the result will *only* be from the Greek deity list. If they pick "All," it will pull from the entire database.
    *   **Expand Deity Database:** Significantly increase the number of deities in each mythology. Add complex and "darker" figures like Hades, Loki, Set, or Gumiho to create more varied and interesting outcomes.
3.  **Update `about.html`:** Revise the description to set the expectation that a "guardian spirit" can be a complex figure, reflecting both light and shadow, not just a purely positive guardian.
