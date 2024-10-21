"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.registrationSuccessEmailBody = void 0;
const registrationSuccessEmailBody = (userData) => `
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
          border-bottom: #4caf50 4px solid; /* Green color for success */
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
          color: #4caf50; /* Green color for success */
          font-weight: bold;
        }
        header a#login {
          display: inline;
          padding: 2px 10px;
          font-weight: bold;
          color: #fff;
          background: #4caf50; /* Green color for success */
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
              <li><a href="https://fare.com.bd/dashboard">Dashboard</a></li>
            </ul>
          </nav>
        </div>
      </header>
      <div class="container">
        <h1>Registration Successful</h1>
        <p>Hello ${userData.name},</p>
        <p>Congratulations! Your registration with Fare.com.bd was successful.</p>
        <p>Thank you for joining us. We're excited to have you on board!</p>
        <p>Best regards,<br>Noreply - Fare.com.bd</p>
      </div>
    </body>
  </html>
`;
exports.registrationSuccessEmailBody = registrationSuccessEmailBody;
