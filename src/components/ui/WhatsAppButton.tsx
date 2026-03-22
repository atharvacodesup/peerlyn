import * as React from 'react';
import { MessageCircle } from 'lucide-react';
import { Button } from './Button';
import { cn } from '../../lib/utils';

interface WhatsAppButtonProps {
  phone?: string;
  className?: string;
  variant?: "default" | "destructive" | "outline" | "secondary" | "ghost" | "link";
  size?: "default" | "sm" | "lg" | "icon";
  children?: React.ReactNode;
}

export function WhatsAppButton({ phone, className, variant = "default", size = "default", children }: WhatsAppButtonProps) {
  const handleClick = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (!phone) return;
    
    const cleanPhone = phone.replace(/\D/g, '');
    const text = encodeURIComponent("Hello, I found your profile on Peerlyn and would like to connect with you.");
    window.open(`https://wa.me/${cleanPhone}?text=${text}`, "_blank");
  };

  return (
    <Button 
      variant={variant} 
      size={size} 
      className={cn(
        "hover:scale-105 active:scale-95 transition-all duration-200 hover:shadow-md",
        className
      )} 
      onClick={handleClick}
      disabled={!phone}
      title={!phone ? "Phone number not available" : "Message on WhatsApp"}
    >
      {children || (
        <>
          <MessageCircle className="h-4 w-4 mr-2" />
          Message
        </>
      )}
    </Button>
  );
}
