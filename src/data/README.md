# Mock Data Documentation

This folder contains all mock data for testing the DPR Quality Assessment System.

## Files

### 1. `mockDPRData.ts`
Contains 12 sample DPR projects across all 8 NE states with various statuses:
- Complete project information (name, budget, description, etc.)
- Different statuses (Pending, AI Accepted, Under Review, Approved, Rejected, Under Appeal)
- AI scores and risk levels
- Helper functions for filtering and statistics

**Usage:**
```typescript
import { mockDPRs, getDPRsByState, getRecentDPRs } from './data/mockDPRData';

// Get all DPRs from Assam
const assamDPRs = getDPRsByState('Assam');

// Get recent 5 DPRs
const recent = getRecentDPRs(5);
```

### 2. `mockStakeholderProfiles.ts`
Contains 12 stakeholder profiles (1-2 per state):
- Complete profile information
- Login credentials (email/password)
- Department and designation details
- Helper functions for authentication

**Usage:**
```typescript
import { authenticateStakeholder, getProfileByEmail } from './data/mockStakeholderProfiles';

// Authenticate user
const profile = authenticateStakeholder(email, password);

// Get profile by email
const user = getProfileByEmail('pema.khandu@arunachal.gov.in');
```

### 3. `CREDENTIALS.md`
Complete list of all login credentials for testing:
- Organized by state
- Includes department and designation
- Lists number of DPRs per stakeholder
- Instructions for logging in

## State Coverage

Each NE state has stakeholders and projects:

| State | Stakeholders | DPRs | Project Types |
|-------|--------------|------|---------------|
| Arunachal Pradesh | 2 | 2 | Road, Skill Development |
| Assam | 2 | 2 | Healthcare, Rural Electrification |
| Manipur | 2 | 2 | Skill Dev, Handloom |
| Meghalaya | 2 | 2 | Water Supply, Waste Management |
| Mizoram | 1 | 1 | Bamboo Processing |
| Nagaland | 1 | 1 | Heritage Tourism |
| Sikkim | 1 | 1 | Organic Farming |
| Tripura | 1 | 1 | Smart Classrooms |

## DPR Status Distribution

- **Pending AI Review:** 3 DPRs
- **AI Accepted:** 2 DPRs
- **Under Engineer Review:** 2 DPRs
- **Approved:** 3 DPRs
- **AI Rejected:** 1 DPR
- **Under Appeal:** 1 DPR

## Data Relationships

### How Data is Linked:
1. **Stakeholder → DPRs:** Each DPR has a `stakeholderEmail` field that matches a stakeholder's email
2. **Dashboard Filtering:** Stakeholder dashboard shows only DPRs where `dpr.stakeholderEmail === user.email`
3. **State Association:** Both stakeholders and DPRs have `state` fields for filtering

### Example Flow:
```
User Login (pema.khandu@arunachal.gov.in)
    ↓
AuthContext authenticates using mockStakeholderProfiles
    ↓
User object created with email
    ↓
Dashboard filters mockDPRs by user.email
    ↓
Shows only DPRs submitted by this stakeholder
```

## Testing Scenarios

### 1. Test Multi-State Coverage
- Login as different state stakeholders
- Verify each sees only their DPRs
- Check state-specific data

### 2. Test Different DPR Statuses
- Login as stakeholders with different status DPRs
- Verify status badges and colors
- Test filtering by status

### 3. Test Statistics
- Check if dashboard stats match actual DPR count
- Verify budget calculations
- Test approval/rejection rates

### 4. Test Authentication
- Try valid credentials
- Try invalid credentials
- Test different roles (Stakeholder vs Engineer)

## Sample Test Accounts

**Quick Test Accounts:**
1. **Arunachal Pradesh** - pema.khandu@arunachal.gov.in / password123
2. **Assam** - himanta.sarma@assam.gov.in / password123
3. **Manipur** - biren.singh@manipur.gov.in / password123
4. **Meghalaya** - conrad.sangma@meghalaya.gov.in / password123

All passwords: `password123`

## Adding New Data

### To add a new DPR:
1. Open `mockDPRData.ts`
2. Add new object to `mockDPRs` array
3. Ensure `stakeholderEmail` matches existing stakeholder
4. Update statistics if needed

### To add a new Stakeholder:
1. Open `mockStakeholderProfiles.ts`
2. Add new profile to `stakeholderProfiles` array
3. Update `CREDENTIALS.md` with new login info
4. Create matching DPRs in `mockDPRData.ts`

## Notes

- All passwords are intentionally simple for demo purposes
- In production, use proper authentication and hashed passwords
- Mock data uses realistic Indian government structure and terminology
- Budget amounts are in INR (Indian Rupees)
- Date format: ISO 8601 (YYYY-MM-DD)
