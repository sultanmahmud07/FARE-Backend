/* eslint-disable @typescript-eslint/no-var-requires */
import express, { Application } from 'express';
import morgan from 'morgan';
import { rateLimit } from 'express-rate-limit';
import cors from 'cors';
import globalErrorHandler from './app/middlewares/globalErrorHandler';
import routes from './app/routes';
import { NotFoundHandler } from './errors/NotFoundHandler';
import cookieParser from 'cookie-parser';
import bodyParser from 'body-parser';
import fileUpload from 'express-fileupload';
// import path from 'path';
// import { unPaidBookingPDF } from './app/modules/send-mail/final-unpaid-booking-pdf';

export const app: Application = express();

// app.use(
//   cors({
//     // origin: [
//     // 'https://fare.com.bd',
//     // 'http://localhost:5000'
//     // 'http://192.168.0.123:3000',
//     // 'https://fare-client-3.vercel.app',
//     // ],
//     origin: '*',
//     credentials: true,
//   }),
// );

// app.use(
//   cors({
//     origin: (origin, callback) => {
//       callback(null, true); // Allows all origins
//     },
//     credentials: true, // Allows cookies/credentials
//   }),
// );

app.use(
  cors({
    origin: (origin, callback) => {
      const allowedOrigins = [
        'https://fare.com.bd',
        'https://fare-client-woad.vercel.app',
        'http://localhost:3000',
        'http://localhost:3001',
        'http://localhost:3002',
        'http://localhost:5000',
      ];

      if (!origin || allowedOrigins.includes(origin)) {
        // Allow if the origin is in the list or if there's no origin (e.g., Postman or server-side requests)
        callback(null, true);
      } else {
        // Fallback to allowing all origins
        callback(null, true); // Allow all other origins
      }
    },
    credentials: true, // Allow cookies and authorization headers
  }),
);

// app.use(
//   cors({
//     origin: 'https://fare.com.bd', // Replace with your front-end's domain
//     methods: ['GET', 'POST', 'PUT', 'DELETE'],
//     credentials: true,
//   }),
// );

// app.use(
//   cors({
//     origin: (origin, callback) => {
//       callback(null, true); // allow all origins
//     },
//     credentials: true,
//   }),
// );

app.use(cookieParser());
app.use(bodyParser.urlencoded({ extended: true }));
app.use(bodyParser.json());
app.use(fileUpload());
//parser
app.use(express.json({ limit: '900mb' }));
app.use(express.urlencoded({ extended: true }));

app.use('/uploads', express.static('uploads'));
// app.use('/uploads', express.static(path.join(__dirname, 'uploads')));
// uploads/hotel/rrr/h1/ggg.png
// app.use('/src/uploads', express.static('src/uploads'));

const limiter = rateLimit({
  max: 100,
  windowMs: 15 * 60 * 1000,
  standardHeaders: 'draft-7',
  legacyHeaders: false,
  message: 'too many requests sent by this ip, please try again in 15 minute!',
});

// app.use((req, res, next) => {
//   res.header('Access-Control-Allow-Origin', '*');
//   res.header(
//     'Access-Control-Allow-Headers',
//     'Origin, X-Requested-With, Content-Type, Accept',
//   );
//   next();
// });

//All Routes
app.use('/', routes);

app.use(morgan('dev'));
app.use(limiter);

// app.get('/pdf', (req, res) => {
// res.send(unPaidBookingPDF);
// });

app.set('view engine', 'ejs');
app.get('/', (req, res) => {
  res.status(200).json({
    message: 'Welcome to the FARE API Service',
  });
});

//Global Error Handler
app.use(globalErrorHandler);

//handle not found
app.use(NotFoundHandler.handle);
