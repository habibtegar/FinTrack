import React from 'react';
import {
  Wallet,
  Landmark,
  Smartphone,
  CreditCard,
  Coins,
  PiggyBank,
  Briefcase,
  ShieldCheck,
  DollarSign,
  Building2,
  CircleDollarSign,
  Tag,
} from 'lucide-react';
import type { LucideProps } from 'lucide-react';

interface AccountIconProps extends LucideProps {
  name: string;
}

export const AccountIcon: React.FC<AccountIconProps> = ({ name, ...props }) => {
  switch (name) {
    case 'Wallet':
      return <Wallet {...props} />;
    case 'Landmark':
      return <Landmark {...props} />;
    case 'Smartphone':
      return <Smartphone {...props} />;
    case 'CreditCard':
      return <CreditCard {...props} />;
    case 'Coins':
      return <Coins {...props} />;
    case 'PiggyBank':
      return <PiggyBank {...props} />;
    case 'Briefcase':
      return <Briefcase {...props} />;
    case 'ShieldCheck':
      return <ShieldCheck {...props} />;
    case 'DollarSign':
      return <DollarSign {...props} />;
    case 'Building2':
      return <Building2 {...props} />;
    case 'CircleDollarSign':
      return <CircleDollarSign {...props} />;
    default:
      return <Tag {...props} />;
  }
};
