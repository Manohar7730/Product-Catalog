import React from 'react'
import "../styles/footer.css";

export default function Footer() {
  return (
    <footer id='footer'>
        <div>
            <p>Count of favorites: <span id='count'>0</span></p>
        </div>
      <p id='copy-right'>© 2023 Product Catalog. All rights reserved.</p>
    </footer>
  )
}
