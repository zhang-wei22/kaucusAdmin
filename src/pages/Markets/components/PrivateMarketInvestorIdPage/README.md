# Investor ID Page - Project Structure

## Overview

This is a clean, modular implementation of an investor ID page for secondary market investors with comprehensive investor information displayed across multiple well-organized sections.

## Folder Structure

```
src/pages/Markets/components/InvestorIdPage/
├── index.tsx                          # Main page component
├── index.ts                           # Barrel export file
├── types/
│   └── index.ts                       # TypeScript type definitions
├── sections/
│   ├── index.ts                       # Barrel export file
│   ├── InvestorProfileSection.tsx     # Investor profile & classification
│   ├── ContactCommunicationSection.tsx # Contact info & preferences
│   ├── AccountAuthenticationSection.tsx # Account status & security
│   ├── KycComplianceSection.tsx       # KYC verification & compliance
│   └── InvestmentProfileSection.tsx   # Investment preferences
└── data/
    ├── index.ts                       # Barrel export file
    └── investorData.ts                # Dummy investor data
```

## File Descriptions

### Types (`types/index.ts`)

Defines all TypeScript interfaces for investor data:

- `InvestorProfile` - Basic investor identity and classification
- `Contact` - Contact information and communication preferences
- `Account` - Account status and login history
- `KycCompliance` - KYC verification documents and compliance info
- `InvestmentProfile` - Investment preferences and objectives
- `InvestorData` - Combined investor information

### Data (`data/investorData.ts`)

Contains `DUMMY_INVESTOR` object with realistic sample data for:

- Meridian Capital Ventures Ltd (Institutional Fund investor)
- Multiple contact methods and locations
- Complete KYC documentation
- Investment preferences and risk profile

### Sections

#### InvestorProfileSection

**File:** `sections/InvestorProfileSection.tsx`
**Displays:**

- Profile photo/avatar
- Legal name and investor ID
- Investor type badge
- Registration date
- KYC status
- Risk profile classification
- Investor tier (Accredited, Institutional, etc.)

#### ContactCommunicationSection

**File:** `sections/ContactCommunicationSection.tsx`
**Displays:**

- Email and phone numbers
- Office address with city/state/country
- Timezone
- Preferred contact method
- Primary contact person and role
- Formatted address with location details

#### AccountAuthenticationSection

**File:** `sections/AccountAuthenticationSection.tsx`
**Displays:**

- Account status (Active/Suspended/Frozen/Inactive)
- Last login date and time
- Two-factor authentication status
- Account creation and update dates
- Expandable login history with:
  - Login date/time
  - IP address
  - Device type
  - Geographic location

#### KycComplianceSection

**File:** `sections/KycComplianceSection.tsx`
**Displays:**

- PEP (Politically Exposed Person) status
- Sanctions list check status
- Government ID information
- Company registration numbers
- Tax ID
- Document count
- Expandable KYC documents list with:
  - Document name and type
  - Upload date
  - Verification status
  - Expiry date
  - Download/View options
- Compliance notes

#### InvestmentProfileSection

**File:** `sections/InvestmentProfileSection.tsx`
**Displays:**

- Experience level (Beginner/Intermediate/Advanced)
- Risk tolerance description
- Expandable investment objectives
- Expandable preferred asset classes
- Expandable investment strategies
- Expandable sector preferences
- Expandable geographic preferences
- Minimum investment amount
- Maximum investment exposure limit
- Blacklisted assets (if any)

### Main Page Component (`index.tsx`)

**File:** `InvestorIdPage/index.tsx`
**Features:**

- Breadcrumb navigation
- Page title with investor name and ID
- Action buttons (Email, Call, Message, Export, Menu)
- Organized layout combining all sections
- Responsive design
- Sticky header with actions

## Component Features

### Design Highlights

- **Color-coded sections** - Each section has a unique left border color for visual hierarchy
- **Expandable/Collapsible sections** - Investment preferences and login history are expandable
- **Status badges** - Color-coded status indicators (green/yellow/red)
- **Icon usage** - Lucide React icons for visual clarity
- **Responsive layout** - Grid system adapts to mobile/tablet/desktop
- **Dark mode support** - Full dark mode compatibility with Tailwind classes

### Interactive Elements

- Expandable login history
- Expandable KYC documents with view/download options
- Expandable investment preferences sections
- Action buttons for communication and export
- Hover effects on cards and buttons

## Usage

### Importing the Component

```tsx
import InvestorIdPage from "@/pages/Markets/components/InvestorIdPage";

// Or individual sections:
import {
  InvestorProfileSection,
  ContactCommunicationSection,
  AccountAuthenticationSection,
  KycComplianceSection,
  InvestmentProfileSection,
} from "@/pages/Markets/components/InvestorIdPage/sections";
```

### Using with Real Data

```tsx
import { InvestorData } from '@/pages/Markets/components/InvestorIdPage/types'

const myInvestor: InvestorData = {
  profile: { /* ... */ },
  contact: { /* ... */ },
  account: { /* ... */ },
  kyc: { /* ... */ },
  investment: { /* ... */ }
}

// Pass to sections as props
<InvestorProfileSection profile={myInvestor.profile} />
<ContactCommunicationSection contact={myInvestor.contact} />
```

## Customization

### Adding New Sections

1. Create a new file in `sections/` folder
2. Follow the existing component pattern with Props interface
3. Export from `sections/index.ts`
4. Import and add to main `index.tsx`

### Modifying Dummy Data

Edit `data/investorData.ts` to change sample investor information. The structure matches the types defined in `types/index.ts`.

### Styling

- Uses Tailwind CSS for styling
- Follows the design system colors (primary, muted, foreground, border, etc.)
- Cards use the `Card` component from `@/components/ui/card`
- Status badges use `StatusBadge` from `@/components/ui/status-badge`

## Dependencies

- React 19.2.0
- Lucide React (icons)
- Tailwind CSS
- React Router DOM (for navigation)
- Custom UI components (Card, StatusBadge, etc.)

## Next Steps

1. Connect to real investor data API
2. Add actual routing for individual investor IDs
3. Implement action handlers (Email, Call, Message, Export)
4. Add additional sections (Portfolio, Holdings, Transactions, etc.)
5. Integrate real KYC document management
6. Add audit logging for profile views
