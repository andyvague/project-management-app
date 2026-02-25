require('dotenv').config();
const { sequelize } = require('./connection');
const { User, Project, Task, Comment, TaskAssignment } = require('../models');

const seed = async () => {
  try {
    await sequelize.authenticate();
    console.log('Connected to database.');

    await sequelize.sync({ alter: true });
    console.log('Models synchronized.');

    // Clean existing seed data (preserve manually created users)
    await Comment.destroy({ where: {} });
    await TaskAssignment.destroy({ where: {} });
    await Task.destroy({ where: {} });
    await Project.destroy({ where: {} });
    const seedEmails = [
      'alice@monkeybrains.net', 'bob@monkeybrains.net',
      'carol@monkeybrains.net', 'dan@monkeybrains.net', 'eva@monkeybrains.net'
    ];
    await User.destroy({ where: { email: seedEmails } });
    console.log('Cleaned existing data.');

    // --- Users ---
    const users = await Promise.all([
      User.create({
        email: 'alice@monkeybrains.net',
        password: 'password123',
        firstName: 'Alice',
        lastName: 'Chen',
        role: 'admin',
      }),
      User.create({
        email: 'bob@monkeybrains.net',
        password: 'password123',
        firstName: 'Bob',
        lastName: 'Martinez',
        role: 'manager',
      }),
      User.create({
        email: 'carol@monkeybrains.net',
        password: 'password123',
        firstName: 'Carol',
        lastName: 'Johnson',
        role: 'member',
      }),
      User.create({
        email: 'dan@monkeybrains.net',
        password: 'password123',
        firstName: 'Dan',
        lastName: 'Kim',
        role: 'member',
      }),
      User.create({
        email: 'eva@monkeybrains.net',
        password: 'password123',
        firstName: 'Eva',
        lastName: 'Novak',
        role: 'member',
      }),
    ]);
    console.log(`Created ${users.length} users.`);

    const [alice, bob, carol, dan, eva] = users;

    // --- Projects ---
    const now = new Date();
    const projects = await Promise.all([
      Project.create({
        name: 'Fiber Rollout - Mission District',
        description: 'Deploy new fiber infrastructure across the Mission District. Includes trenching, conduit placement, and customer activation for 500+ residential units.',
        status: 'active',
        priority: 'high',
        startDate: new Date(now.getFullYear(), now.getMonth() - 1, 15),
        endDate: new Date(now.getFullYear(), now.getMonth() + 3, 30),
        budget: 125000.00,
        color: '#e53935',
        ownerId: alice.id,
      }),
      Project.create({
        name: 'Network Monitoring Dashboard',
        description: 'Build an internal real-time dashboard to monitor network uptime, latency, and bandwidth usage across all nodes.',
        status: 'active',
        priority: 'medium',
        startDate: new Date(now.getFullYear(), now.getMonth(), 1),
        endDate: new Date(now.getFullYear(), now.getMonth() + 2, 15),
        budget: 45000.00,
        color: '#1e88e5',
        ownerId: bob.id,
      }),
      Project.create({
        name: 'Customer Portal Redesign',
        description: 'Redesign the self-service customer portal with improved account management, billing, and support ticket features.',
        status: 'planning',
        priority: 'medium',
        startDate: new Date(now.getFullYear(), now.getMonth() + 1, 1),
        endDate: new Date(now.getFullYear(), now.getMonth() + 4, 30),
        budget: 60000.00,
        color: '#43a047',
        ownerId: alice.id,
      }),
      Project.create({
        name: 'MDU Wiring - Sunset Towers',
        description: 'Complete internal wiring and equipment installation for Sunset Towers, a 120-unit residential building.',
        status: 'active',
        priority: 'urgent',
        startDate: new Date(now.getFullYear(), now.getMonth() - 2, 10),
        endDate: new Date(now.getFullYear(), now.getMonth() + 1, 20),
        budget: 85000.00,
        color: '#fb8c00',
        ownerId: bob.id,
      }),
      Project.create({
        name: 'Annual Security Audit',
        description: 'Conduct the annual security audit of all network infrastructure, access controls, and compliance documentation.',
        status: 'completed',
        priority: 'high',
        startDate: new Date(now.getFullYear(), now.getMonth() - 3, 1),
        endDate: new Date(now.getFullYear(), now.getMonth() - 1, 28),
        budget: 30000.00,
        color: '#8e24aa',
        ownerId: carol.id,
      }),
      Project.create({
        name: 'Rooftop Antenna Upgrades',
        description: 'Upgrade wireless antennas on 15 rooftop sites to improve point-to-point link capacity and reliability.',
        status: 'on-hold',
        priority: 'low',
        startDate: new Date(now.getFullYear(), now.getMonth(), 5),
        endDate: new Date(now.getFullYear(), now.getMonth() + 5, 1),
        budget: 70000.00,
        color: '#00897b',
        ownerId: dan.id,
      }),
    ]);
    console.log(`Created ${projects.length} projects.`);

    const [fiber, dashboard, portal, mdu, audit, antenna] = projects;

    // --- Tasks ---
    const tasks = await Promise.all([
      // Fiber Rollout tasks
      Task.create({ title: 'Survey utility routes on Valencia St', description: 'Map existing underground utilities and identify optimal trenching paths from 16th to 24th St.', status: 'done', priority: 'high', dueDate: new Date(now.getFullYear(), now.getMonth() - 1, 25), estimatedHours: 16, actualHours: 14, projectId: fiber.id, tags: ['survey', 'field-work'], isCompleted: true, completedAt: new Date(now.getFullYear(), now.getMonth() - 1, 24) }),
      Task.create({ title: 'Obtain city trenching permits', description: 'Submit permit applications to SF DPW for all planned trenching locations.', status: 'done', priority: 'urgent', dueDate: new Date(now.getFullYear(), now.getMonth(), 5), estimatedHours: 8, actualHours: 12, projectId: fiber.id, tags: ['permits', 'admin'], isCompleted: true, completedAt: new Date(now.getFullYear(), now.getMonth(), 3) }),
      Task.create({ title: 'Trench and lay conduit on 20th St', description: 'Excavate trench, install 2" conduit, and backfill from Mission to Guerrero.', status: 'in-progress', priority: 'high', dueDate: new Date(now.getFullYear(), now.getMonth(), 20), estimatedHours: 40, actualHours: 18, projectId: fiber.id, tags: ['construction', 'field-work'] }),
      Task.create({ title: 'Pull fiber through existing conduit', description: 'Pull single-mode fiber through previously installed conduit runs.', status: 'todo', priority: 'medium', dueDate: new Date(now.getFullYear(), now.getMonth() + 1, 10), estimatedHours: 24, projectId: fiber.id, tags: ['fiber', 'field-work'] }),
      Task.create({ title: 'Splice fiber at distribution points', description: 'Fusion splice fiber at 8 distribution cabinets along the route.', status: 'todo', priority: 'medium', dueDate: new Date(now.getFullYear(), now.getMonth() + 1, 25), estimatedHours: 32, projectId: fiber.id, tags: ['fiber', 'splicing'] }),
      Task.create({ title: 'Customer activation batch 1 (100 units)', description: 'Install ONTs and activate service for the first 100 residential customers.', status: 'todo', priority: 'low', dueDate: new Date(now.getFullYear(), now.getMonth() + 2, 15), estimatedHours: 60, projectId: fiber.id, tags: ['activation', 'customer'] }),

      // Network Dashboard tasks
      Task.create({ title: 'Design dashboard wireframes', description: 'Create wireframes for the main dashboard view, node detail view, and alert feed.', status: 'done', priority: 'high', dueDate: new Date(now.getFullYear(), now.getMonth(), 10), estimatedHours: 12, actualHours: 10, projectId: dashboard.id, tags: ['design', 'ux'], isCompleted: true, completedAt: new Date(now.getFullYear(), now.getMonth(), 9) }),
      Task.create({ title: 'Set up SNMP polling backend', description: 'Build an SNMP polling service to collect metrics from all network devices every 60s.', status: 'in-progress', priority: 'high', dueDate: new Date(now.getFullYear(), now.getMonth(), 25), estimatedHours: 20, actualHours: 8, projectId: dashboard.id, tags: ['backend', 'snmp'] }),
      Task.create({ title: 'Implement real-time WebSocket feed', description: 'Create WebSocket endpoint to push live metric updates to the dashboard frontend.', status: 'todo', priority: 'medium', dueDate: new Date(now.getFullYear(), now.getMonth() + 1, 5), estimatedHours: 16, projectId: dashboard.id, tags: ['backend', 'websocket'] }),
      Task.create({ title: 'Build latency heatmap component', description: 'React component showing latency heatmap across geographic node locations.', status: 'todo', priority: 'medium', dueDate: new Date(now.getFullYear(), now.getMonth() + 1, 15), estimatedHours: 14, projectId: dashboard.id, tags: ['frontend', 'visualization'] }),
      Task.create({ title: 'Integrate PagerDuty alerting', description: 'Connect dashboard alerts to PagerDuty for on-call notifications when thresholds are exceeded.', status: 'todo', priority: 'low', dueDate: new Date(now.getFullYear(), now.getMonth() + 2, 1), estimatedHours: 8, projectId: dashboard.id, tags: ['integration', 'alerts'] }),

      // Customer Portal tasks
      Task.create({ title: 'User research interviews', description: 'Conduct 10 customer interviews to identify pain points with the current portal.', status: 'review', priority: 'high', dueDate: new Date(now.getFullYear(), now.getMonth() + 1, 10), estimatedHours: 20, actualHours: 18, projectId: portal.id, tags: ['research', 'ux'] }),
      Task.create({ title: 'Design new billing page mockups', description: 'Create high-fidelity mockups for the redesigned billing and payment history page.', status: 'in-progress', priority: 'medium', dueDate: new Date(now.getFullYear(), now.getMonth() + 1, 20), estimatedHours: 16, actualHours: 6, projectId: portal.id, tags: ['design', 'billing'] }),
      Task.create({ title: 'Implement SSO with Google/Microsoft', description: 'Add single sign-on support so customers can log in with Google or Microsoft accounts.', status: 'todo', priority: 'medium', dueDate: new Date(now.getFullYear(), now.getMonth() + 2, 15), estimatedHours: 24, projectId: portal.id, tags: ['auth', 'sso'] }),

      // MDU Wiring tasks
      Task.create({ title: 'Complete riser cable installation floors 1-5', description: 'Run vertical riser cables from the MDF to each floor distribution frame.', status: 'done', priority: 'urgent', dueDate: new Date(now.getFullYear(), now.getMonth() - 1, 30), estimatedHours: 30, actualHours: 28, projectId: mdu.id, tags: ['cabling', 'construction'], isCompleted: true, completedAt: new Date(now.getFullYear(), now.getMonth() - 1, 29) }),
      Task.create({ title: 'Install ethernet jacks in units 101-140', description: 'Install and terminate Cat6A jacks in 40 apartment units.', status: 'in-progress', priority: 'high', dueDate: new Date(now.getFullYear(), now.getMonth(), 15), estimatedHours: 48, actualHours: 32, projectId: mdu.id, tags: ['cabling', 'installation'] }),
      Task.create({ title: 'Test and certify all drops', description: 'Use Fluke tester to certify all cable runs meet Cat6A specifications.', status: 'todo', priority: 'high', dueDate: new Date(now.getFullYear(), now.getMonth() + 1, 1), estimatedHours: 20, projectId: mdu.id, tags: ['testing', 'certification'] }),
      Task.create({ title: 'Install switches in floor IDFs', description: 'Mount and configure PoE switches in each floor IDF closet.', status: 'todo', priority: 'medium', dueDate: new Date(now.getFullYear(), now.getMonth() + 1, 10), estimatedHours: 12, projectId: mdu.id, tags: ['networking', 'installation'] }),

      // Security Audit tasks (all done)
      Task.create({ title: 'Vulnerability scan of edge routers', description: 'Run Nessus vulnerability scans on all edge routers and document findings.', status: 'done', priority: 'high', dueDate: new Date(now.getFullYear(), now.getMonth() - 2, 15), estimatedHours: 8, actualHours: 7, projectId: audit.id, tags: ['security', 'scanning'], isCompleted: true, completedAt: new Date(now.getFullYear(), now.getMonth() - 2, 14) }),
      Task.create({ title: 'Review access control policies', description: 'Audit all employee and vendor access credentials against the principle of least privilege.', status: 'done', priority: 'high', dueDate: new Date(now.getFullYear(), now.getMonth() - 2, 20), estimatedHours: 12, actualHours: 14, projectId: audit.id, tags: ['security', 'policy'], isCompleted: true, completedAt: new Date(now.getFullYear(), now.getMonth() - 2, 21) }),
      Task.create({ title: 'Compile audit report and recommendations', description: 'Write final audit report with risk ratings and remediation recommendations.', status: 'done', priority: 'medium', dueDate: new Date(now.getFullYear(), now.getMonth() - 1, 15), estimatedHours: 16, actualHours: 18, projectId: audit.id, tags: ['documentation', 'report'], isCompleted: true, completedAt: new Date(now.getFullYear(), now.getMonth() - 1, 16) }),

      // Antenna Upgrade tasks
      Task.create({ title: 'Order Ubiquiti AF60 LR antennas (x15)', description: 'Purchase 15 AirFiber 60 LR units plus mounting hardware from distributor.', status: 'done', priority: 'medium', dueDate: new Date(now.getFullYear(), now.getMonth(), 10), estimatedHours: 4, actualHours: 3, projectId: antenna.id, tags: ['procurement'], isCompleted: true, completedAt: new Date(now.getFullYear(), now.getMonth(), 8) }),
      Task.create({ title: 'Schedule rooftop access with building managers', description: 'Coordinate access windows with property managers at all 15 sites.', status: 'in-progress', priority: 'medium', dueDate: new Date(now.getFullYear(), now.getMonth(), 20), estimatedHours: 10, actualHours: 4, projectId: antenna.id, tags: ['coordination', 'admin'] }),
      Task.create({ title: 'Swap antenna at 22nd & Valencia hub', description: 'Replace legacy Cambium radio with new AF60 LR and align link to Potrero Hill.', status: 'todo', priority: 'high', dueDate: new Date(now.getFullYear(), now.getMonth() + 1, 5), estimatedHours: 6, projectId: antenna.id, tags: ['installation', 'field-work'] }),
    ]);
    console.log(`Created ${tasks.length} tasks.`);

    // --- Task Assignments ---
    const assignments = [
      { userId: carol.id, taskId: tasks[2].id },   // Carol: trench conduit
      { userId: dan.id, taskId: tasks[2].id },      // Dan: trench conduit
      { userId: carol.id, taskId: tasks[3].id },    // Carol: pull fiber
      { userId: dan.id, taskId: tasks[4].id },      // Dan: splice fiber
      { userId: eva.id, taskId: tasks[5].id },      // Eva: customer activation
      { userId: bob.id, taskId: tasks[7].id },      // Bob: SNMP polling
      { userId: eva.id, taskId: tasks[8].id },      // Eva: websocket feed
      { userId: eva.id, taskId: tasks[9].id },      // Eva: heatmap component
      { userId: carol.id, taskId: tasks[11].id },   // Carol: user research
      { userId: alice.id, taskId: tasks[12].id },   // Alice: billing mockups
      { userId: dan.id, taskId: tasks[15].id },     // Dan: install jacks
      { userId: carol.id, taskId: tasks[16].id },   // Carol: test drops
      { userId: dan.id, taskId: tasks[22].id },     // Dan: schedule rooftop
      { userId: carol.id, taskId: tasks[23].id },   // Carol: swap antenna
    ];
    await Promise.all(assignments.map(a => TaskAssignment.create(a)));
    console.log(`Created ${assignments.length} task assignments.`);

    // --- Comments ---
    const comments = await Promise.all([
      Comment.create({ content: 'Permit for Valencia St was approved ahead of schedule. We can start trenching next Monday.', userId: alice.id, projectId: fiber.id, taskId: tasks[1].id }),
      Comment.create({ content: 'Hit an unexpected gas line at 20th & Shotwell. Need to reroute 30 feet of conduit. Adding 2 days to the estimate.', userId: carol.id, projectId: fiber.id, taskId: tasks[2].id }),
      Comment.create({ content: 'I updated the route plan. New path avoids the gas line entirely. See attached PDF.', userId: dan.id, projectId: fiber.id, taskId: tasks[2].id }),
      Comment.create({ content: 'Wireframes approved by stakeholders. Moving to hi-fi mockups next week.', userId: bob.id, projectId: dashboard.id, taskId: tasks[6].id }),
      Comment.create({ content: 'SNMP polling is working for Mikrotik devices. Still debugging Cisco SNMP v3 auth — getting timeout errors.', userId: bob.id, projectId: dashboard.id, taskId: tasks[7].id }),
      Comment.create({ content: 'Customer interviews revealed that 80% want a mobile-friendly billing view. Prioritizing responsive design.', userId: carol.id, projectId: portal.id, taskId: tasks[11].id }),
      Comment.create({ content: 'Floors 1-3 riser cables passed continuity test. Floors 4-5 scheduled for testing tomorrow.', userId: dan.id, projectId: mdu.id, taskId: tasks[14].id }),
      Comment.create({ content: 'Found 3 critical CVEs on two edge routers. Patches applied and verified. Details in the report appendix.', userId: eva.id, projectId: audit.id, taskId: tasks[18].id }),
      Comment.create({ content: 'Building manager at 22nd & Valencia confirmed rooftop access for March 1st, 8 AM - 4 PM window.', userId: dan.id, projectId: antenna.id, taskId: tasks[22].id }),
      Comment.create({ content: 'Great progress on the fiber rollout everyone! We are ahead of the Q2 target.', userId: alice.id, projectId: fiber.id }),
    ]);
    console.log(`Created ${comments.length} comments.`);

    console.log('\nSeed completed successfully!');
    console.log('Login credentials for all seeded users: password123');
    console.log('Users: alice@monkeybrains.net, bob@monkeybrains.net, carol@monkeybrains.net, dan@monkeybrains.net, eva@monkeybrains.net');

    process.exit(0);
  } catch (error) {
    console.error('Seed failed:', error);
    process.exit(1);
  }
};

seed();
