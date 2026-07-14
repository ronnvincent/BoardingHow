// ============================================================
// BoardingHow - Built-in Dashboard Modules
// ============================================================
// Registers the section loader expected by app.js.
// ============================================================

(function () {
    'use strict';

    const data = {
        properties: [
            { name: 'Maple House', address: '24 Sampaguita St., Cebu City', manager: 'Nina Cruz', rooms: 18, occupancy: '96%', monthly: 118500, status: 'active' },
            { name: 'Harbor Residences', address: '8 Mactan Ave., Lapu-Lapu', manager: 'Paolo Tan', rooms: 14, occupancy: '89%', monthly: 88750, status: 'active' },
            { name: 'Northline Dormitory', address: '71 Aurora Blvd., Quezon City', manager: 'Rhea Santos', rooms: 22, occupancy: '92%', monthly: 142300, status: 'active' },
            { name: 'Cedar Annex', address: '15 Lopez Jaena St., Iloilo City', manager: 'Unassigned', rooms: 9, occupancy: '64%', monthly: 39200, status: 'review' }
        ],
        rooms: [
            { property: 'Maple House', room: '101', floor: 1, type: 'Standard', beds: '4 / 4', rate: 7200, status: 'occupied' },
            { property: 'Maple House', room: '204', floor: 2, type: 'Deluxe', beds: '3 / 4', rate: 8500, status: 'available' },
            { property: 'Harbor Residences', room: '3A', floor: 3, type: 'Corner', beds: '2 / 2', rate: 9100, status: 'occupied' },
            { property: 'Northline Dormitory', room: 'B12', floor: 2, type: 'Standard', beds: '5 / 6', rate: 6800, status: 'available' },
            { property: 'Cedar Annex', room: '102', floor: 1, type: 'Standard', beds: '0 / 4', rate: 6200, status: 'maintenance' }
        ],
        beds: [
            { room: '101', bed: 'Bed A', tenant: 'Mika Santos', rate: 7200, status: 'occupied' },
            { room: '101', bed: 'Bed B', tenant: 'Luis Ramos', rate: 7200, status: 'occupied' },
            { room: '204', bed: 'Bed A', tenant: 'Open', rate: 8500, status: 'available' },
            { room: '204', bed: 'Bed B', tenant: 'Ana Reyes', rate: 8500, status: 'occupied' },
            { room: '3A', bed: 'Upper Bunk', tenant: 'Carlo Dizon', rate: 9100, status: 'occupied' },
            { room: 'B12', bed: 'Bed E', tenant: 'Open', rate: 6800, status: 'available' },
            { room: '102', bed: 'Bed A', tenant: 'Maintenance hold', rate: 6200, status: 'maintenance' }
        ],
        managers: [
            { name: 'Nina Cruz', email: 'nina.cruz@boardinghow.local', portfolio: 'Maple House', tenants: 43, collection: '97%', status: 'active' },
            { name: 'Paolo Tan', email: 'paolo.tan@boardinghow.local', portfolio: 'Harbor Residences', tenants: 31, collection: '91%', status: 'active' },
            { name: 'Rhea Santos', email: 'rhea.santos@boardinghow.local', portfolio: 'Northline Dormitory', tenants: 48, collection: '94%', status: 'active' }
        ],
        tenants: [
            { name: 'Mika Santos', room: '101 - Bed A', phone: '+63 917 204 1111', lease: 'Active', balance: 0, status: 'current' },
            { name: 'Luis Ramos', room: '101 - Bed B', phone: '+63 918 204 1112', lease: 'Active', balance: 7200, status: 'pending' },
            { name: 'Ana Reyes', room: '204 - Bed B', phone: '+63 919 204 1113', lease: 'Active', balance: 8500, status: 'overdue' },
            { name: 'Carlo Dizon', room: '3A - Upper Bunk', phone: '+63 920 204 1114', lease: 'Active', balance: 0, status: 'current' },
            { name: 'Bea Flores', room: 'B12 - Bed D', phone: '+63 921 204 1115', lease: 'Move-in pending', balance: 6800, status: 'pending' }
        ],
        leases: [
            { tenant: 'Mika Santos', bed: '101 - Bed A', start: '2026-01-05', end: '2026-12-31', rate: 7200, deposit: 7200, status: 'active' },
            { tenant: 'Luis Ramos', bed: '101 - Bed B', start: '2026-02-01', end: '2026-08-31', rate: 7200, deposit: 7200, status: 'active' },
            { tenant: 'Ana Reyes', bed: '204 - Bed B', start: '2026-03-15', end: '2026-09-14', rate: 8500, deposit: 8500, status: 'active' },
            { tenant: 'Carlo Dizon', bed: '3A - Upper Bunk', start: '2025-11-01', end: '2026-10-31', rate: 9100, deposit: 9100, status: 'active' },
            { tenant: 'Jessa Lim', bed: 'B12 - Bed C', start: '2025-08-01', end: '2026-06-30', rate: 6800, deposit: 6800, status: 'expired' }
        ],
        payments: [
            { tenant: 'Mika Santos', period: 'July 2026', amount: 7200, due: '2026-07-15', paid: '2026-07-12', method: 'GCash', reference: 'GC-48291', status: 'paid' },
            { tenant: 'Luis Ramos', period: 'July 2026', amount: 7200, due: '2026-07-15', paid: '', method: 'Cash', reference: 'Pending', status: 'pending' },
            { tenant: 'Ana Reyes', period: 'July 2026', amount: 8500, due: '2026-07-05', paid: '', method: 'Bank transfer', reference: 'Pending', status: 'overdue' },
            { tenant: 'Carlo Dizon', period: 'July 2026', amount: 9100, due: '2026-07-10', paid: '2026-07-08', method: 'Online', reference: 'ON-77204', status: 'paid' },
            { tenant: 'Bea Flores', period: 'Deposit', amount: 6800, due: '2026-07-18', paid: '', method: 'GCash', reference: 'Pending', status: 'pending' },
            { tenant: 'Jessa Lim', period: 'June 2026', amount: 6800, due: '2026-06-15', paid: '2026-06-13', method: 'Cash', reference: 'OR-1037', status: 'paid' }
        ],
        maintenance: [
            { subject: 'Aircon leaking water', tenant: 'Ana Reyes', room: '204', created: '2026-07-13', priority: 'High', status: 'open' },
            { subject: 'Bathroom light replacement', tenant: 'Luis Ramos', room: '101', created: '2026-07-11', priority: 'Medium', status: 'in_progress' },
            { subject: 'Wi-Fi intermittent at night', tenant: 'Mika Santos', room: '101', created: '2026-07-09', priority: 'Low', status: 'resolved' },
            { subject: 'Window latch loose', tenant: 'Carlo Dizon', room: '3A', created: '2026-07-07', priority: 'Medium', status: 'closed' }
        ],
        auditLogs: [
            { user: 'Nina Cruz', action: 'Recorded payment', table: 'payments', created: '2026-07-14 09:24' },
            { user: 'Paolo Tan', action: 'Updated bed status', table: 'beds', created: '2026-07-14 08:11' },
            { user: 'Rhea Santos', action: 'Created lease', table: 'leases', created: '2026-07-13 17:45' },
            { user: 'Demo Administrator', action: 'Assigned manager', table: 'properties', created: '2026-07-13 14:02' }
        ],
        tenantLease: {
            property: 'Maple House',
            room: '101 - Bed A',
            start: '2026-01-05',
            end: '2026-12-31',
            rate: 7200,
            deposit: 7200,
            status: 'active'
        }
    };

    const statusClasses = {
        active: 'badge-success',
        available: 'badge-success',
        closed: 'badge-neutral',
        current: 'badge-success',
        expired: 'badge-neutral',
        in_progress: 'badge-info',
        maintenance: 'badge-warning',
        occupied: 'badge-info',
        open: 'badge-danger',
        overdue: 'badge-danger',
        paid: 'badge-success',
        pending: 'badge-warning',
        resolved: 'badge-success',
        review: 'badge-warning'
    };

    const columnSets = {
        properties: [
            { key: 'name', label: 'Property' },
            { key: 'address', label: 'Address' },
            { key: 'manager', label: 'Manager' },
            { key: 'rooms', label: 'Rooms' },
            { key: 'occupancy', label: 'Occupancy' },
            { key: 'monthly', label: 'Monthly rent', type: 'money' },
            { key: 'status', label: 'Status', type: 'badge' }
        ],
        rooms: [
            { key: 'property', label: 'Property' },
            { key: 'room', label: 'Room' },
            { key: 'floor', label: 'Floor' },
            { key: 'type', label: 'Type' },
            { key: 'beds', label: 'Beds filled' },
            { key: 'rate', label: 'Base rate', type: 'money' },
            { key: 'status', label: 'Status', type: 'badge' }
        ],
        beds: [
            { key: 'room', label: 'Room' },
            { key: 'bed', label: 'Bed' },
            { key: 'tenant', label: 'Tenant' },
            { key: 'rate', label: 'Monthly rate', type: 'money' },
            { key: 'status', label: 'Status', type: 'badge' }
        ],
        managers: [
            { key: 'name', label: 'Manager' },
            { key: 'email', label: 'Email' },
            { key: 'portfolio', label: 'Portfolio' },
            { key: 'tenants', label: 'Tenants' },
            { key: 'collection', label: 'Collection' },
            { key: 'status', label: 'Status', type: 'badge' }
        ],
        tenants: [
            { key: 'name', label: 'Tenant' },
            { key: 'room', label: 'Room / bed' },
            { key: 'phone', label: 'Phone' },
            { key: 'lease', label: 'Lease' },
            { key: 'balance', label: 'Balance', type: 'money' },
            { key: 'status', label: 'Account', type: 'badge' }
        ],
        leases: [
            { key: 'tenant', label: 'Tenant' },
            { key: 'bed', label: 'Bed' },
            { key: 'start', label: 'Start', type: 'date' },
            { key: 'end', label: 'End', type: 'date' },
            { key: 'rate', label: 'Rate', type: 'money' },
            { key: 'deposit', label: 'Deposit', type: 'money' },
            { key: 'status', label: 'Status', type: 'badge' }
        ],
        payments: [
            { key: 'tenant', label: 'Tenant' },
            { key: 'period', label: 'Period' },
            { key: 'amount', label: 'Amount', type: 'money' },
            { key: 'due', label: 'Due date', type: 'date' },
            { key: 'paid', label: 'Paid date', type: 'date' },
            { key: 'method', label: 'Method' },
            { key: 'reference', label: 'Reference' },
            { key: 'status', label: 'Status', type: 'badge' }
        ],
        tenantPayments: [
            { key: 'period', label: 'Period' },
            { key: 'amount', label: 'Amount', type: 'money' },
            { key: 'due', label: 'Due date', type: 'date' },
            { key: 'paid', label: 'Paid date', type: 'date' },
            { key: 'method', label: 'Method' },
            { key: 'reference', label: 'Reference' },
            { key: 'status', label: 'Status', type: 'badge' }
        ],
        maintenance: [
            { key: 'subject', label: 'Request' },
            { key: 'tenant', label: 'Tenant' },
            { key: 'room', label: 'Room' },
            { key: 'created', label: 'Created', type: 'date' },
            { key: 'priority', label: 'Priority' },
            { key: 'status', label: 'Status', type: 'badge' }
        ],
        auditLogs: [
            { key: 'user', label: 'User' },
            { key: 'action', label: 'Action' },
            { key: 'table', label: 'Table' },
            { key: 'created', label: 'Created' }
        ]
    };

    const routes = {
        owner: {
            dashboard: renderOwnerDashboard,
            properties: renderProperties,
            rooms: renderRooms,
            managers: renderManagers,
            tenants: renderTenants,
            payments: renderPayments,
            'audit-logs': renderAuditLogs
        },
        manager: {
            dashboard: renderManagerDashboard,
            beds: renderBeds,
            tenants: renderTenants,
            leases: renderLeases,
            payments: renderPayments,
            maintenance: renderMaintenance
        },
        tenant: {
            dashboard: renderTenantDashboard,
            'my-lease': renderMyLease,
            'my-payments': renderMyPayments,
            maintenance: renderTenantMaintenance,
            'my-profile': renderMyProfile
        }
    };

    function renderOwnerDashboard(ctx) {
        return [
            intro('Portfolio overview', 'A consolidated view of properties, managers, occupancy, and collections.', [
                action('Export report', 'fas fa-download', 'Portfolio export is ready to connect to a reporting service.')
            ]),
            stats([
                { icon: 'fas fa-wallet', tone: 'green', label: 'Monthly collections', value: money(248500, ctx), change: '93% collection rate' },
                { icon: 'fas fa-building', tone: 'blue', label: 'Properties', value: '4', change: '3 assigned managers' },
                { icon: 'fas fa-bed', tone: 'purple', label: 'Occupied beds', value: '118 / 128', change: '92% occupancy' },
                { icon: 'fas fa-triangle-exclamation', tone: 'amber', label: 'Open issues', value: '6', change: '2 high priority' }
            ]),
            grid([
                panel('Top performing properties', table(columnSets.properties, data.properties.slice(0, 3), ctx)),
                panel('Portfolio health', details([
                    ['Projected rent', money(388750, ctx)],
                    ['Collected this month', money(248500, ctx)],
                    ['Pending rent', money(32100, ctx)],
                    ['Overdue rent', money(14500, ctx)]
                ]))
            ])
        ].join('');
    }

    function renderManagerDashboard(ctx) {
        return [
            intro('Manager workspace', 'Daily operating view for beds, leases, payments, and tenant requests.', [
                action('Record payment', 'fas fa-plus', 'Payment recording needs a connected Supabase project before saving.')
            ]),
            stats([
                { icon: 'fas fa-receipt', tone: 'green', label: 'Collected in July', value: money(23100, ctx), change: '3 payments posted' },
                { icon: 'fas fa-clock', tone: 'amber', label: 'Pending payments', value: money(14000, ctx), change: '2 tenants pending' },
                { icon: 'fas fa-bed', tone: 'blue', label: 'Available beds', value: '2', change: '1 ready this week' },
                { icon: 'fas fa-screwdriver-wrench', tone: 'red', label: 'Open repairs', value: '2', change: '1 high priority' }
            ]),
            grid([
                panel('Payment focus', table(columnSets.payments, data.payments.slice(0, 4), ctx)),
                panel('Today at a glance', details([
                    ['Move-ins pending', '1 tenant'],
                    ['Renewals this month', '3 leases'],
                    ['Rooms needing attention', 'Room 204'],
                    ['Next follow-up', 'Ana Reyes']
                ]))
            ])
        ].join('');
    }

    function renderTenantDashboard(ctx) {
        const tenantName = ctx.currentProfile?.full_name || 'Demo User';

        return [
            intro('Welcome back, ' + escapeHTML(tenantName), 'Your lease, payments, and maintenance activity in one place.', [
                action('Request maintenance', 'fas fa-plus', 'Maintenance requests can be submitted after Supabase is configured.')
            ]),
            stats([
                { icon: 'fas fa-file-contract', tone: 'blue', label: 'Lease status', value: 'Active', change: 'Ends Dec 31, 2026' },
                { icon: 'fas fa-credit-card', tone: 'green', label: 'Current balance', value: money(0, ctx), change: 'July rent paid' },
                { icon: 'fas fa-calendar-day', tone: 'amber', label: 'Next due date', value: 'Aug 15', change: money(7200, ctx) + ' rent' },
                { icon: 'fas fa-tools', tone: 'purple', label: 'Requests', value: '1', change: 'Resolved this month' }
            ]),
            grid([
                panel('Lease snapshot', details([
                    ['Property', data.tenantLease.property],
                    ['Room / bed', data.tenantLease.room],
                    ['Monthly rent', money(data.tenantLease.rate, ctx)],
                    ['Security deposit', money(data.tenantLease.deposit, ctx)]
                ])),
                panel('Recent payments', table(columnSets.tenantPayments, tenantPayments(), ctx))
            ])
        ].join('');
    }

    function renderProperties(ctx) {
        return listingPage(
            'Properties',
            'Portfolio locations, assignment status, occupancy, and monthly rent.',
            'Add property',
            'Property creation needs Supabase credentials before saving.',
            stats([
                { icon: 'fas fa-building', tone: 'blue', label: 'Properties', value: data.properties.length, change: '4 connected locations' },
                { icon: 'fas fa-door-open', tone: 'green', label: 'Rooms', value: '63', change: '58 active rooms' },
                { icon: 'fas fa-users', tone: 'purple', label: 'Tenants', value: '128', change: '118 occupied beds' },
                { icon: 'fas fa-chart-line', tone: 'amber', label: 'Avg occupancy', value: '85%', change: 'Across all properties' }
            ]),
            panel('Property register', table(columnSets.properties, data.properties, ctx))
        );
    }

    function renderRooms(ctx) {
        return listingPage(
            'Rooms and beds',
            'Room configuration and occupancy visibility across the portfolio.',
            'Add room',
            'Room creation needs Supabase credentials before saving.',
            stats([
                { icon: 'fas fa-door-open', tone: 'blue', label: 'Rooms tracked', value: data.rooms.length, change: 'Across 4 properties' },
                { icon: 'fas fa-bed', tone: 'green', label: 'Beds filled', value: '14 / 20', change: '70% in this view' },
                { icon: 'fas fa-broom', tone: 'amber', label: 'Maintenance holds', value: '1', change: 'Cedar Annex 102' }
            ]),
            panel('Room register', table(columnSets.rooms, data.rooms, ctx))
        );
    }

    function renderBeds(ctx) {
        return listingPage(
            'Bed status',
            'Availability, assigned tenant, and monthly rate by bed.',
            'Add bed',
            'Bed creation needs Supabase credentials before saving.',
            stats([
                { icon: 'fas fa-bed', tone: 'green', label: 'Occupied beds', value: '4', change: '2 available' },
                { icon: 'fas fa-door-open', tone: 'blue', label: 'Open beds', value: '2', change: 'Ready for assignment' },
                { icon: 'fas fa-screwdriver-wrench', tone: 'amber', label: 'On hold', value: '1', change: 'Maintenance status' }
            ]),
            panel('Bed board', table(columnSets.beds, data.beds, ctx))
        );
    }

    function renderManagers(ctx) {
        return listingPage(
            'Managers',
            'Property assignments, managed tenant count, and collection performance.',
            'Invite manager',
            'Manager invitations need Supabase Auth email templates before sending.',
            stats([
                { icon: 'fas fa-user-shield', tone: 'blue', label: 'Active managers', value: data.managers.length, change: 'All assigned' },
                { icon: 'fas fa-building-user', tone: 'green', label: 'Assigned properties', value: '3 / 4', change: '1 property unassigned' },
                { icon: 'fas fa-percent', tone: 'purple', label: 'Avg collection', value: '94%', change: 'July performance' }
            ]),
            panel('Manager directory', table(columnSets.managers, data.managers, ctx))
        );
    }

    function renderTenants(ctx) {
        return listingPage(
            'Tenants',
            'Tenant accounts, assigned beds, lease status, and outstanding balances.',
            'Add tenant',
            'Tenant creation needs Supabase credentials before saving.',
            stats([
                { icon: 'fas fa-users', tone: 'blue', label: 'Tenants listed', value: data.tenants.length, change: 'Preview roster' },
                { icon: 'fas fa-check-circle', tone: 'green', label: 'Current accounts', value: '2', change: 'No balance' },
                { icon: 'fas fa-clock', tone: 'amber', label: 'Pending balances', value: '2', change: money(14000, ctx) },
                { icon: 'fas fa-circle-exclamation', tone: 'red', label: 'Overdue', value: '1', change: money(8500, ctx) }
            ]),
            panel('Tenant roster', table(columnSets.tenants, data.tenants, ctx))
        );
    }

    function renderLeases(ctx) {
        return listingPage(
            'Leases',
            'Active and historical lease terms with bed assignment and deposit details.',
            'Create lease',
            'Lease creation needs Supabase credentials before saving.',
            stats([
                { icon: 'fas fa-file-contract', tone: 'green', label: 'Active leases', value: '4', change: '1 expired' },
                { icon: 'fas fa-calendar-check', tone: 'blue', label: 'Renewals due', value: '2', change: 'Next 60 days' },
                { icon: 'fas fa-vault', tone: 'purple', label: 'Deposits held', value: money(38800, ctx), change: 'Preview ledger' }
            ]),
            panel('Lease register', table(columnSets.leases, data.leases, ctx))
        );
    }

    function renderPayments(ctx) {
        return listingPage(
            'Payments',
            'Rent collection, due dates, payment references, and overdue accounts.',
            'Record payment',
            'Payment recording needs a connected Supabase project before saving.',
            stats([
                { icon: 'fas fa-wallet', tone: 'green', label: 'Paid', value: money(23100, ctx), change: '3 payments' },
                { icon: 'fas fa-hourglass-half', tone: 'amber', label: 'Pending', value: money(14000, ctx), change: '2 payments' },
                { icon: 'fas fa-triangle-exclamation', tone: 'red', label: 'Overdue', value: money(8500, ctx), change: '1 payment' },
                { icon: 'fas fa-receipt', tone: 'blue', label: 'Entries', value: data.payments.length, change: 'July ledger' }
            ]),
            panel('Payment ledger', table(columnSets.payments, data.payments, ctx))
        );
    }

    function renderMaintenance(ctx) {
        return listingPage(
            'Maintenance',
            'Tenant maintenance requests by room, urgency, and resolution status.',
            'Create request',
            'Maintenance request creation needs Supabase credentials before saving.',
            stats([
                { icon: 'fas fa-inbox', tone: 'red', label: 'Open', value: '1', change: 'Needs assignment' },
                { icon: 'fas fa-spinner', tone: 'blue', label: 'In progress', value: '1', change: 'Technician assigned' },
                { icon: 'fas fa-check', tone: 'green', label: 'Resolved', value: '1', change: 'This week' },
                { icon: 'fas fa-box-archive', tone: 'purple', label: 'Closed', value: '1', change: 'Archived' }
            ]),
            panel('Request queue', table(columnSets.maintenance, data.maintenance, ctx))
        );
    }

    function renderAuditLogs(ctx) {
        return listingPage(
            'Audit logs',
            'Recent operational changes and the system table affected.',
            'Export logs',
            'Audit log export is ready to connect to a reporting service.',
            stats([
                { icon: 'fas fa-clipboard-list', tone: 'blue', label: 'Events shown', value: data.auditLogs.length, change: 'Recent activity' },
                { icon: 'fas fa-user-check', tone: 'green', label: 'Active users', value: '4', change: 'Last 24 hours' },
                { icon: 'fas fa-database', tone: 'purple', label: 'Tables touched', value: '4', change: 'Payments, beds, leases, properties' }
            ]),
            panel('Recent activity', table(columnSets.auditLogs, data.auditLogs, ctx))
        );
    }

    function renderMyLease(ctx) {
        return [
            intro('My lease', 'Current room, rate, lease period, and deposit record.', [
                action('Download copy', 'fas fa-download', 'Lease downloads can be generated after document storage is configured.')
            ]),
            stats([
                { icon: 'fas fa-file-contract', tone: 'green', label: 'Status', value: 'Active', change: 'In good standing' },
                { icon: 'fas fa-calendar', tone: 'blue', label: 'Lease period', value: '12 months', change: 'Jan 5 - Dec 31' },
                { icon: 'fas fa-wallet', tone: 'purple', label: 'Monthly rent', value: money(data.tenantLease.rate, ctx), change: 'Due every 15th' }
            ]),
            grid([
                panel('Lease details', details([
                    ['Property', data.tenantLease.property],
                    ['Room / bed', data.tenantLease.room],
                    ['Start date', date(data.tenantLease.start, ctx)],
                    ['End date', date(data.tenantLease.end, ctx)],
                    ['Security deposit', money(data.tenantLease.deposit, ctx)],
                    ['Status', badge(data.tenantLease.status)]
                ])),
                panel('House reminders', details([
                    ['Quiet hours', '10:00 PM - 6:00 AM'],
                    ['Payment window', '1st - 15th monthly'],
                    ['Visitor registration', 'Required at front desk'],
                    ['Emergency contact', '+63 917 000 8899']
                ]))
            ])
        ].join('');
    }

    function renderMyPayments(ctx) {
        return listingPage(
            'My payments',
            'Personal rent payment history, references, and upcoming due dates.',
            'Pay rent',
            'Online payments can be enabled after a payment gateway is connected.',
            stats([
                { icon: 'fas fa-circle-check', tone: 'green', label: 'Current balance', value: money(0, ctx), change: 'No amount due' },
                { icon: 'fas fa-calendar-day', tone: 'amber', label: 'Next due', value: 'Aug 15', change: money(7200, ctx) },
                { icon: 'fas fa-receipt', tone: 'blue', label: 'Receipts', value: '3', change: 'Available in history' }
            ]),
            panel('Payment history', table(columnSets.tenantPayments, tenantPayments(), ctx))
        );
    }

    function renderTenantMaintenance(ctx) {
        const tenantRows = data.maintenance
            .filter(item => item.tenant === 'Mika Santos')
            .map(item => ({ ...item, tenant: 'You' }));

        return listingPage(
            'Maintenance',
            'Your submitted maintenance requests and latest status updates.',
            'New request',
            'Maintenance requests can be submitted after Supabase is configured.',
            stats([
                { icon: 'fas fa-check', tone: 'green', label: 'Resolved', value: '1', change: 'Wi-Fi issue closed' },
                { icon: 'fas fa-inbox', tone: 'blue', label: 'Open requests', value: '0', change: 'Nothing pending' },
                { icon: 'fas fa-clock', tone: 'amber', label: 'Avg response', value: '1 day', change: 'Current property' }
            ]),
            panel('My requests', table(columnSets.maintenance, tenantRows, ctx))
        );
    }

    function renderMyProfile(ctx) {
        const profile = ctx.currentProfile || {};
        const displayName = profile.full_name || 'Demo User';
        const email = profile.email || 'user@boardinghow.local';

        return [
            intro('My profile', 'Contact details and emergency information used by property staff.', [
                action('Update profile', 'fas fa-pen', 'Profile editing needs Supabase profile updates before saving.')
            ]),
            grid([
                panel('Contact information', details([
                    ['Full name', escapeHTML(displayName)],
                    ['Email', escapeHTML(email)],
                    ['Phone', '+63 917 204 1111'],
                    ['Role', badge(profile.role || 'tenant')]
                ])),
                panel('Emergency contact', details([
                    ['Name', 'Maria Santos'],
                    ['Relationship', 'Parent'],
                    ['Phone', '+63 917 555 0184'],
                    ['Preferred contact', 'Phone call']
                ]))
            ])
        ].join('');
    }

    function listingPage(title, subtitle, actionLabel, toastMessage, metricsHTML, contentHTML) {
        return [
            intro(title, subtitle, [
                action(actionLabel, 'fas fa-plus', toastMessage)
            ]),
            metricsHTML,
            contentHTML
        ].join('');
    }

    function tenantPayments() {
        return [
            { period: 'July 2026', amount: 7200, due: '2026-07-15', paid: '2026-07-12', method: 'GCash', reference: 'GC-48291', status: 'paid' },
            { period: 'June 2026', amount: 7200, due: '2026-06-15', paid: '2026-06-11', method: 'Online', reference: 'ON-67118', status: 'paid' },
            { period: 'May 2026', amount: 7200, due: '2026-05-15', paid: '2026-05-14', method: 'Cash', reference: 'OR-0982', status: 'paid' }
        ];
    }

    function intro(title, subtitle, actions = []) {
        return `
            <div class="section-header">
                <div>
                    <h3 class="section-heading">${escapeHTML(title)}</h3>
                    <p class="section-subtitle">${escapeHTML(subtitle)}</p>
                </div>
                ${actions.length ? `<div class="section-actions">${actions.join('')}</div>` : ''}
            </div>
        `;
    }

    function action(label, icon, toastMessage) {
        return `
            <button type="button" class="btn btn-outline btn-sm" data-toast="${escapeAttribute(toastMessage)}">
                <i class="${escapeAttribute(icon)}"></i>
                <span>${escapeHTML(label)}</span>
            </button>
        `;
    }

    function stats(items) {
        return `
            <div class="stats-grid">
                ${items.map(item => `
                    <div class="stat-card">
                        <div class="stat-icon ${escapeAttribute(item.tone)}">
                            <i class="${escapeAttribute(item.icon)}"></i>
                        </div>
                        <div class="stat-content">
                            <div class="stat-label">${escapeHTML(item.label)}</div>
                            <div class="stat-value">${item.value}</div>
                            <div class="stat-change ${item.tone === 'red' ? 'down' : 'up'}">${item.change}</div>
                        </div>
                    </div>
                `).join('')}
            </div>
        `;
    }

    function grid(cards) {
        return `<div class="content-grid">${cards.join('')}</div>`;
    }

    function panel(title, body) {
        return `
            <div class="card">
                <div class="card-header">
                    <h3 class="card-title">${escapeHTML(title)}</h3>
                </div>
                <div class="card-body">${body}</div>
            </div>
        `;
    }

    function details(items) {
        return `
            <div class="detail-list">
                ${items.map(([label, value]) => `
                    <div class="detail-item">
                        <span>${escapeHTML(label)}</span>
                        <strong>${value}</strong>
                    </div>
                `).join('')}
            </div>
        `;
    }

    function table(columns, rows, ctx) {
        if (!rows.length) {
            return `
                <div class="empty-state compact">
                    <i class="fas fa-inbox"></i>
                    <h3>No records yet</h3>
                    <p>New records will appear here after they are created.</p>
                </div>
            `;
        }

        return `
            <div class="data-table-wrapper">
                <table class="data-table">
                    <thead>
                        <tr>
                            ${columns.map(column => `<th>${escapeHTML(column.label)}</th>`).join('')}
                        </tr>
                    </thead>
                    <tbody>
                        ${rows.map(row => `
                            <tr>
                                ${columns.map(column => `<td>${cell(row, column, ctx)}</td>`).join('')}
                            </tr>
                        `).join('')}
                    </tbody>
                </table>
            </div>
        `;
    }

    function cell(row, column, ctx) {
        const value = row[column.key];

        if (column.type === 'money') return money(value, ctx);
        if (column.type === 'date') return date(value, ctx);
        if (column.type === 'badge') return badge(value);

        return escapeHTML(value || '');
    }

    function money(value, ctx) {
        const amount = Number(value || 0);
        return ctx.formatCurrency ? ctx.formatCurrency(amount) : `PHP ${amount.toLocaleString('en-PH')}`;
    }

    function date(value, ctx) {
        if (!value) return '<span class="text-muted">Pending</span>';
        return ctx.formatDate ? ctx.formatDate(value) : escapeHTML(value);
    }

    function badge(value) {
        const key = String(value || 'neutral').toLowerCase().replace(/\s+/g, '_').replace(/-/g, '_');
        const className = statusClasses[key] || 'badge-neutral';
        const label = key.split('_').map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(' ');

        return `<span class="badge ${className}">${escapeHTML(label)}</span>`;
    }

    function bindActions(container, ctx) {
        container.querySelectorAll('[data-toast]').forEach(button => {
            button.addEventListener('click', () => {
                ctx.showToast(button.dataset.toast, 'info');
            });
        });
    }

    function renderMissing(role, sectionId) {
        return `
            <div class="empty-state">
                <i class="fas fa-layer-group"></i>
                <h3>Section unavailable</h3>
                <p>${escapeHTML(role)} does not have a ${escapeHTML(sectionId)} section configured.</p>
            </div>
        `;
    }

    function escapeHTML(value) {
        return String(value ?? '').replace(/[&<>"']/g, char => ({
            '&': '&amp;',
            '<': '&lt;',
            '>': '&gt;',
            '"': '&quot;',
            "'": '&#39;'
        }[char]));
    }

    function escapeAttribute(value) {
        return escapeHTML(value).replace(/`/g, '&#96;');
    }

    window.BoardingHow = window.BoardingHow || {};

    window.BoardingHow.loadSection = function (role, sectionId, container, ctx) {
        const renderer = routes[role] && routes[role][sectionId];
        const content = renderer ? renderer(ctx) : renderMissing(role, sectionId);

        container.innerHTML = `<section class="dashboard-section active">${content}</section>`;
        bindActions(container, ctx);
    };
})();
