# Hospital Management System API

A comprehensive Node.js REST API for hospital management system built with Express.js and MongoDB.

## Features

- **User Management**: Admin and doctor authentication
- **Specialties**: Medical specialties management
- **Doctors**: Doctor profiles and information
- **Patients**: Patient records and information
- **Appointments**: Appointment scheduling and management
- **Payments**: Payment processing and tracking
- **Checkups**: Medical checkup records
- **Prescriptions**: Prescription management
- **Walk-ins**: Walk-in patient management
- **Doctor Schedules**: Doctor availability scheduling

## Database Schema

### Tables/Collections

1. **specialties** - Medical specialties
2. **users** - System users (admin, doctor)
3. **doctors** - Doctor profiles
4. **people** - Patient records
5. **doctor_schedule** - Doctor availability
6. **appointments** - Patient appointments
7. **payments** - Payment records
8. **checkups** - Medical checkup records
9. **prescriptions** - Prescription details
10. **walk_in** - Walk-in patient records

## Installation

1. Clone the repository
2. Install dependencies:
   ```bash
   npm install
   ```

3. Create a `.env` file in the root directory:
   ```
   PORT=3000
   MONGODB_URI=mongodb://localhost:27017/hospital_management
   NODE_ENV=development
   ```

4. Make sure MongoDB is running on your system

5. Start the server:
   ```bash
   npm start
   ```
   
   For development with auto-restart:
   ```bash
   npm run dev
   ```

## API Endpoints

### Specialties
- `GET /api/specialties` - Get all specialties
- `GET /api/specialties/:id` - Get specialty by ID
- `POST /api/specialties` - Create new specialty
- `PUT /api/specialties/:id` - Update specialty
- `DELETE /api/specialties/:id` - Delete specialty

### Users
- `GET /api/users` - Get all users
- `GET /api/users/:id` - Get user by ID
- `POST /api/users` - Create new user
- `PUT /api/users/:id` - Update user
- `DELETE /api/users/:id` - Delete user

### Doctors
- `GET /api/doctors` - Get all doctors
- `GET /api/doctors/:id` - Get doctor by ID
- `POST /api/doctors` - Create new doctor
- `PUT /api/doctors/:id` - Update doctor
- `DELETE /api/doctors/:id` - Delete doctor
- `GET /api/doctors/specialty/:specialtyId` - Get doctors by specialty

### People (Patients)
- `GET /api/people` - Get all patients
- `GET /api/people/:id` - Get patient by ID
- `POST /api/people` - Create new patient
- `PUT /api/people/:id` - Update patient
- `DELETE /api/people/:id` - Delete patient
- `GET /api/people/search/:query` - Search patients

### Doctor Schedules
- `GET /api/schedules` - Get all schedules
- `GET /api/schedules/:id` - Get schedule by ID
- `POST /api/schedules` - Create new schedule
- `PUT /api/schedules/:id` - Update schedule
- `DELETE /api/schedules/:id` - Delete schedule
- `GET /api/schedules/doctor/:doctorId` - Get schedules by doctor

### Appointments
- `GET /api/appointments` - Get all appointments
- `GET /api/appointments/:id` - Get appointment by ID
- `POST /api/appointments` - Create new appointment
- `PUT /api/appointments/:id` - Update appointment
- `DELETE /api/appointments/:id` - Delete appointment
- `GET /api/appointments/doctor/:doctorId` - Get appointments by doctor
- `GET /api/appointments/patient/:patientId` - Get appointments by patient

### Payments
- `GET /api/payments` - Get all payments
- `GET /api/payments/:id` - Get payment by ID
- `POST /api/payments` - Create new payment
- `PUT /api/payments/:id` - Update payment
- `DELETE /api/payments/:id` - Delete payment
- `GET /api/payments/report/daily/:date` - Get daily payment report

### Checkups
- `GET /api/checkups` - Get all checkups
- `GET /api/checkups/:id` - Get checkup by ID
- `POST /api/checkups` - Create new checkup
- `PUT /api/checkups/:id` - Update checkup
- `DELETE /api/checkups/:id` - Delete checkup
- `GET /api/checkups/date/:date` - Get checkups by date

### Prescriptions
- `GET /api/prescriptions` - Get all prescriptions
- `GET /api/prescriptions/:id` - Get prescription by ID
- `POST /api/prescriptions` - Create new prescription
- `PUT /api/prescriptions/:id` - Update prescription
- `DELETE /api/prescriptions/:id` - Delete prescription
- `GET /api/prescriptions/checkup/:checkupId` - Get prescriptions by checkup
- `GET /api/prescriptions/medicine/:medicineName` - Get prescriptions by medicine

### Walk-ins
- `GET /api/walkins` - Get all walk-ins
- `GET /api/walkins/:id` - Get walk-in by ID
- `POST /api/walkins` - Create new walk-in
- `PUT /api/walkins/:id` - Update walk-in
- `DELETE /api/walkins/:id` - Delete walk-in
- `GET /api/walkins/doctor/:doctorId` - Get walk-ins by doctor
- `GET /api/walkins/patient/:patientId` - Get walk-ins by patient
- `GET /api/walkins/date/:date` - Get walk-ins by date

### Health Check
- `GET /health` - API health status

## Query Parameters

Most GET endpoints support filtering with query parameters:

- `status` - Filter by status (active/inactive, pending/approved/etc.)
- `doctor_id` - Filter by doctor ID
- `patient_id` - Filter by patient ID
- `date` - Filter by date (YYYY-MM-DD format)
- `specialty` - Filter by specialty ID

## Error Handling

The API returns appropriate HTTP status codes:
- `200` - Success
- `201` - Created
- `400` - Bad Request
- `404` - Not Found
- `500` - Internal Server Error

Error responses include an error message:
```json
{
  "error": "Error description"
}
```

## Security

- Password hashing with bcryptjs
- Helmet.js for security headers
- CORS enabled
- Input validation with Mongoose

## Development

The API includes:
- Morgan for HTTP request logging
- Nodemon for auto-restart during development
- Environment variable configuration
- Comprehensive error handling

## License

ISC
