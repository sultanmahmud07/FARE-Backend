"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.sendEmailPartner = void 0;
const sendEmailPartner = (partner, booking, users) => `
  <html>
    <head>
      <style>
        body {
          font-family: Arial, sans-serif;
          margin: 0;
          padding: 0;
          background-color: #f4f4f4;
        }
        .container {
          width: 80%;
          margin: auto;
          overflow: hidden;
        }
        header {
          background: #ffffff;
          color: #000;
          padding-top: 30px;
          min-height: 70px;
          border-bottom: #e8491d 4px solid;
        }
        header a {
          color: #000;
          text-decoration: none;
          text-transform: uppercase;
          font-size: 16px;
        }
        header ul {
          padding: 0;
          margin: 0;
          list-style: none;
          overflow: hidden;
        }
        header #logo {
          float: left;
          display: block;
          margin: 0;
          padding: 0;
        }
        header #logo img {
          width: 100%;
        }
        header nav {
          float: right;
          margin-top: 10px;
        }
        header .highlight, header a:hover {
          color: #e8491d;
          font-weight: bold;
        }
        header a#login {
          display: inline;
          padding: 2px 10px;
          font-weight: bold;
          color: #fff;
          background: #e8491d;
          font-size: 17px;
          border-radius: 5px;
        }
        header #branding img {
          width: 200px;
          height: auto;
          float: left;
        }
        header .highlight, header a:hover {
          color: #e8491d;
          font-weight: bold;
        }
        header a#login {
          display: inline;
          padding: 2px 10px;
          font-weight: bold;
          color: #fff;
          background: #e8491d;
          font-size: 17px;
          border-radius: 5px;
        }
        header #branding img {
          width: 200px;
          height: auto;
          float: left;
        }
        header .highlight, header a:hover {
          color: #e8491d;
          font-weight: bold;
        }
        header a#login {
          display: inline;
          padding: 2px 10px;
          font-weight: bold;
          color: #fff;
          background: #e8491d;
          font-size: 17px;
          border-radius: 5px;
        }
        header #branding img {
          width: 200px;
          height: auto;
          float: left;
        }
        header .highlight, header a:hover {
          color: #e8491d;
          font-weight: bold;
        }
        header a#login {
          display: inline;
          padding: 2px 10px;
          font-weight: bold;
          color: #fff;
          background: #e8491d;
          font-size: 17px;
          border-radius: 5px;
        }
        header #branding img {
          width: 200px;
          height: auto;
          float: left;
        }
        header .highlight, header a:hover {
          color: #e8491d;
          font-weight: bold;
        }
        header a#login {
          display: inline;
          padding: 2px 10px;
          font-weight: bold;
          color: #fff;
          background: #e8491d;
          font-size: 17px;
          border-radius: 5px;
        }
        header #branding img {
          width: 200px;
          height: auto;
          float: left;
        }
        header .highlight, header a:hover {
          color: #e8491d;
          font-weight: bold;
        }
        header a#login {
          display: inline;
          padding: 2px 10px;
          font-weight: bold;
          color: #fff;
          background: #e8491d;
          font-size: 17px;
          border-radius: 5px;
        }
        header #branding img {
          width: 200px;
          height: auto;
          float: left;
        }
        header .highlight, header a:hover {
          color: #e8491d;
          font-weight: bold;
        }
        header a#login {
          display: inline;
          padding: 2px 10px;
          font-weight: bold;
          color: #fff;
          background: #e8491d;
          font-size: 17px;
          border-radius: 5px;
        }
        header #branding img {
          width: 200px;
          height: auto;
          float: left;
        }
        header .highlight, header a:hover {
          color: #e8491d;
          font-weight: bold;
        }
        header a#login {
          display: inline;
          padding: 2px 10px;
          font-weight: bold;
          color: #fff;
          background: #e8491d;
          font-size: 17px;
          border-radius: 5px;
        }
        header #branding img {
          width: 200px;
          height: auto;
          float: left;
        }
        header .highlight, header a:hover {
          color: #e8491d;
          font-weight: bold;
        }
        header a#login {
          display: inline;
          padding: 2px 10px;
          font-weight: bold;
          color: #fff;
          background: #e8491d;
          font-size: 17px;
          border-radius: 5px;
        }
        header #branding img {
          width: 200px;
          height: auto;
          float: left;
        }
        header .highlight, header a:hover {
          color: #e8491d;
          font-weight: bold;
        }
        header a#login {
          display: inline;
          padding: 2px 10px;
          font-weight: bold;
          color: #fff;
          background: #e8491d;
          font-size: 17px;
          border-radius: 5px;
        }
        header #branding img {
          width: 200px;
          height: auto;
          float: left;
        }
      </style>
    </head>
    <body>
      <header>
        <div class="container">
          <div id="branding">
            <img src="https://fare.com.bd/_next/image?url=%2F_next%2Fstatic%2Fmedia%2Flogo.28bea2fd.png&w=256&q=75" alt="Fare Logo">
          </div>
          <nav>
            <ul>
              <li class="highlight"><a href="https://fare.com.bd">Home</a></li>
              <li><a href="https://fare.com.bd/dashboard/booking">Booking Details</a></li>
            </ul>
          </nav>
        </div>
      </header>
      <div class="container">
        <h1>Booking Confirmation</h1>
        <p>Hello ${partner.name},</p>
        <p>You have new booking in Fare.com.bd. Below are the details:</p>
        <ul>
          <li><strong>Booking ID:</strong> ${booking[0].orderId}</li>
          <li><strong>User ID:</strong> ${users === null || users === void 0 ? void 0 : users.id}</li>
          <li><strong>User Name</strong> ${users === null || users === void 0 ? void 0 : users.name}</li>
          <li><strong>User Phone</strong> ${users === null || users === void 0 ? void 0 : users.phone}</li>
          <li><strong>Check-in Date:</strong> ${booking[0].check_in_date}</li>
          <li><strong>Check-out Date:</strong> ${booking[0].check_out_date}</li>
          <li><strong>Total Amount:</strong> ${booking[0].totalPrice}</li> 
        </ul>
        <p>Thank you for choosing Fare.com.bd. We look forward to hosting you!</p>
        <p>Best regards,<br>Noreply - Fare.com.bd</p>
      </div>
    </body>
  </html>
`;
exports.sendEmailPartner = sendEmailPartner;
