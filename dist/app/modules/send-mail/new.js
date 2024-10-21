"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.newtestpdf = void 0;
const newtestpdf = () => `
<html>
  <head>
    <title>Invoice</title>
    <style>
      * {
        margin: 0;
        padding: 0;
        box-sizing: border-box;
      }
      body {
        width: 95%;
        margin: auto;
      }
      .nav {
        display: flex;
        justify-content: space-between;
        align-items: center;
        width: 100%;
        background: #23bcec;
      }
      .img {
        width: 100px;
        height: 40px;
        margin-right: 60px;
      }
      .paid {
        background: #92c84e;
        width: 80px;
        font-size: 35px;
        margin-top: 10px;
      }

      .reservation-para {
        margin-top: 20px;
        border-top: 1px solid black;
        border-bottom: 1px solid black;
        background: #f2f2f2;
      }
      .reservation-parent {
        margin-top: 10px;
        margin-left: 35px;
      }

      .reservation-child {
        font-size: 20px;
      }

      .customer-details {
        margin-top: 20px;
      }

      .customer-details-para {
        font-size: 20px;
        border-top: 1px solid black;
        border-bottom: 1px solid black;
        background: #f2f2f2;
      }
    </style>
  </head>
  <body>
    <main>
      <!-- header-->
      <header class="header">
        <nav class="nav">
          <div style="background-color: #23bcec">
            <h3>Booking Invoice</h3>
            <p class="paid">Paid</p>
          </div>
          <div>
            <img class="img" src="https://i.ibb.co/cXk8CC8/Rectangle-5-1.png" />
          </div>
        </nav>
      </header>

      <!-- RESERVATION -->
      <section class="reservation-main">
        <div>
          <p class="reservation-para">RESERVATION DETAILS</p>
        </div>

        <div>
          <ul class="reservation-parent">
            <li class="reservation-child">Booking ID: 000033</li>
            <li class="reservation-child">Booking Date: 12/34/12</li>
            <li class="reservation-child">Hotel Name: Fare</li>
            <li class="reservation-child">Room Type: 001</li>
            <li class="reservation-child">Number of Nights: 1</li>
            <li class="reservation-child">Number of Guests: 5</li>
            <li class="reservation-child">Booked By: hm nayem</li>
          </ul>
        </div>
      </section>

      <!-- customer details -->

      <section class="customer-details">
        <p class="customer-details-para">CUSTOMER DETAILS</p>
        <div class="customer-details-parent">
          <table>
            <tr>
              <th>Name</th>
              <th>Address</th>
              <th>Email</th>
              <th>Mobile</th>
            </tr>
            <tr>
              <td>Awarapan</td>
              <td>ctg</td>
              <td>aw@pan.com</td>
              <td>+8801624243747</td>
            </tr>
          </table>
        </div>
      </section>
    </main>
  </body>
</html>
`;
exports.newtestpdf = newtestpdf;
