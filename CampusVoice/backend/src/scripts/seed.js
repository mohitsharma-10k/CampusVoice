import dotenv from 'dotenv';
dotenv.config();

import mongoose from 'mongoose';
import User from '../models/User.js';
import Department from '../models/Department.js';
import Grievance from '../models/Grievance.js';
import Notification from '../models/Notification.js';

const seedData = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/campusvoice');
    console.log('[Seeder] Connected to MongoDB');

    // Clean existing data
    await User.deleteMany();
    await Department.deleteMany();
    await Grievance.deleteMany();
    await Notification.deleteMany();
    console.log('[Seeder] Cleared old collections');

    // 1. Create Departments
    const depts = await Department.create([
      {
        name: 'Academic Affairs',
        code: 'ACAD',
        description: 'Course registration, grading queries, examinations, faculty interaction',
        categories: ['Course Registration', 'Examination', 'Grades & Transcript', 'Faculty Dispute'],
      },
      {
        name: 'Hostel & Housing',
        code: 'HOST',
        description: 'Hostel room allocations, maintenance, mess food, cleanliness',
        categories: ['Room Maintenance', 'Mess & Food Quality', 'Sanitation', 'Roommate Conflict'],
      },
      {
        name: 'Campus Infrastructure & IT',
        code: 'INFR',
        description: 'Wi-Fi, laboratory equipment, classroom projectors, sports facilities',
        categories: ['Campus Wi-Fi / Network', 'Lab Equipment', 'Classroom Facilities', 'Electrical / AC'],
      },
      {
        name: 'Student Finance & Accounts',
        code: 'FIN',
        description: 'Tuition fees, scholarship disbursements, fines, refund processing',
        categories: ['Fee Payment', 'Scholarship Disbursement', 'Refund Processing', 'Fine Dispute'],
      },
    ]);

    console.log(`[Seeder] Seeded ${depts.length} departments`);

    // 2. Create Users (Admin, Officers for each department, Complainants)
    const admin = await User.create({
      name: 'System Administrator',
      email: 'admin@campusvoice.edu',
      password: 'password123',
      role: 'admin',
    });

    // Department Officers
    const officerAcad = await User.create({
      name: 'Dr. Sarah Jenkins',
      email: 'sarah.acad@campusvoice.edu',
      password: 'password123',
      role: 'officer',
      department: depts[0]._id,
    });

    const officerHost = await User.create({
      name: 'Mr. David Miller',
      email: 'david.host@campusvoice.edu',
      password: 'password123',
      role: 'officer',
      department: depts[1]._id,
    });

    const officerInfr = await User.create({
      name: 'Eng. Alex Rivera',
      email: 'alex.it@campusvoice.edu',
      password: 'password123',
      role: 'officer',
      department: depts[2]._id,
    });

    const officerFin = await User.create({
      name: 'Ms. Priya Sharma',
      email: 'priya.fin@campusvoice.edu',
      password: 'password123',
      role: 'officer',
      department: depts[3]._id,
    });

    // Update departments with their officers
    depts[0].officers.push(officerAcad._id);
    await depts[0].save();

    depts[1].officers.push(officerHost._id);
    await depts[1].save();

    depts[2].officers.push(officerInfr._id);
    await depts[2].save();

    depts[3].officers.push(officerFin._id);
    await depts[3].save();

    // Complainants (Students & Staff)
    const student1 = await User.create({
      name: 'Aarav Patel',
      email: 'aarav.student@campusvoice.edu',
      password: 'password123',
      role: 'complainant',
      phone: '+1 555-0101',
      isStaff: false,
    });

    const student2 = await User.create({
      name: 'Emily Watson',
      email: 'emily.student@campusvoice.edu',
      password: 'password123',
      role: 'complainant',
      phone: '+1 555-0102',
      isStaff: false,
    });

    const staff1 = await User.create({
      name: 'Prof. Marcus Vance',
      email: 'marcus.staff@campusvoice.edu',
      password: 'password123',
      role: 'complainant',
      phone: '+1 555-0103',
      isStaff: true,
    });

    console.log('[Seeder] Seeded users (1 Admin, 4 Officers, 3 Complainants)');

    // 3. Seed Sample Grievances with Status History
    const g1 = await Grievance.create({
      title: 'Hostel Block B 3rd Floor Wi-Fi completely down',
      description: 'The router on the 3rd floor corridor has been showing a solid red light since yesterday evening.',
      category: 'Campus Wi-Fi / Network',
      priority: 'High',
      status: 'In Progress',
      complainant: student1._id,
      department: depts[2]._id,
      assignedOfficer: officerInfr._id,
      latestRemarks: 'Field technician dispatched to replace faulty network switch.',
      statusHistory: [
        {
          status: 'Submitted',
          updatedBy: student1._id,
          remarks: 'Grievance submitted by complainant',
          timestamp: new Date(Date.now() - 36 * 3600 * 1000),
        },
        {
          status: 'Assigned',
          updatedBy: student1._id,
          remarks: `Auto-assigned to ${officerInfr.name}`,
          timestamp: new Date(Date.now() - 35 * 3600 * 1000),
        },
        {
          status: 'In Progress',
          updatedBy: officerInfr._id,
          remarks: 'Field technician dispatched to replace faulty network switch.',
          timestamp: new Date(Date.now() - 12 * 3600 * 1000),
        },
      ],
    });

    const g2 = await Grievance.create({
      title: 'Incorrect grade entry for CS301 Database Systems',
      description: 'The portal displays a B+ while the physical exam paper evaluation copy indicates an A.',
      category: 'Grades & Transcript',
      priority: 'Urgent',
      status: 'Resolved',
      complainant: student2._id,
      department: depts[0]._id,
      assignedOfficer: officerAcad._id,
      latestRemarks: 'Grade correction slip verified with instructor and updated in Registrar database.',
      resolvedAt: new Date(Date.now() - 4 * 3600 * 1000),
      resolutionDurationHours: 18.5,
      createdAt: new Date(Date.now() - 22.5 * 3600 * 1000),
      statusHistory: [
        {
          status: 'Submitted',
          updatedBy: student2._id,
          remarks: 'Grievance submitted',
          timestamp: new Date(Date.now() - 22.5 * 3600 * 1000),
        },
        {
          status: 'Assigned',
          updatedBy: student2._id,
          remarks: `Auto-assigned to ${officerAcad.name}`,
          timestamp: new Date(Date.now() - 22 * 3600 * 1000),
        },
        {
          status: 'Under Review',
          updatedBy: officerAcad._id,
          remarks: 'Cross-verifying evaluation sheet with Professor Vance.',
          timestamp: new Date(Date.now() - 10 * 3600 * 1000),
        },
        {
          status: 'Resolved',
          updatedBy: officerAcad._id,
          remarks: 'Grade correction slip verified with instructor and updated in Registrar database.',
          timestamp: new Date(Date.now() - 4 * 3600 * 1000),
        },
      ],
    });

    const g3 = await Grievance.create({
      title: 'Water leakage in Mess Dining Hall washing area',
      description: 'Persistent pipe leak creating slippery tiles near the exit.',
      category: 'Sanitation',
      priority: 'Medium',
      status: 'Submitted',
      complainant: student1._id,
      department: depts[1]._id,
      assignedOfficer: officerHost._id,
      latestRemarks: 'Auto-assigned to Mr. David Miller (Hostel & Housing)',
      statusHistory: [
        {
          status: 'Submitted',
          updatedBy: student1._id,
          remarks: 'Grievance submitted by complainant',
          timestamp: new Date(),
        },
      ],
    });

    // 4. Seed Notifications
    await Notification.create([
      {
        recipient: student2._id,
        grievance: g2._id,
        sender: officerAcad._id,
        title: 'Grievance Status: Resolved',
        message: 'Your grievance "Incorrect grade entry for CS301 Database Systems" has been updated to "Resolved". Remarks: "Grade correction slip verified with instructor and updated in Registrar database."',
        type: 'GRIEVANCE_RESOLVED',
        read: false,
      },
      {
        recipient: student1._id,
        grievance: g1._id,
        sender: officerInfr._id,
        title: 'Grievance Status: In Progress',
        message: 'Your grievance "Hostel Block B 3rd Floor Wi-Fi completely down" has been updated to "In Progress".',
        type: 'STATUS_CHANGE',
        read: true,
      },
    ]);

    console.log('[Seeder] Seeded sample grievances and notifications!');
    console.log('\n--- DEMO CREDENTIALS ---');
    console.log('Admin:       admin@campusvoice.edu / password123');
    console.log('Acad Officer: sarah.acad@campusvoice.edu / password123');
    console.log('Hostel Officer: david.host@campusvoice.edu / password123');
    console.log('IT Officer:  alex.it@campusvoice.edu / password123');
    console.log('Student:     aarav.student@campusvoice.edu / password123');
    console.log('Staff:       marcus.staff@campusvoice.edu / password123');
    console.log('------------------------\n');

    await mongoose.disconnect();
    console.log('[Seeder] Finished successfully.');
    process.exit(0);
  } catch (error) {
    console.error(`[Seeder] Error: ${error.message}`);
    process.exit(1);
  }
};

seedData();
