import { ClipboardCheck, Leaf, ReceiptText, ShieldCheck, Smartphone, Truck } from 'lucide-react';
import type { StaticImageData } from 'next/image';
import tomatoes from '@/assets/images/produce/pexels-tomatoes.webp';
import farmersTomatoes from '@/assets/images/waitlist/farmers-tomatoes.webp';
import kitchenCook from '@/assets/images/waitlist/kitchen-cook.webp';

/*
 * How it works, in plan tense as the bible asks before launch (copy from the website review). No
 * riders, live tracking, same-day promises or delivery prices: delivery and the service fee only
 * ever appear at checkout. Photos are licensed stock until we have our own (a farm visit, a kitchen
 * ordering on a phone, an order being checked, a delivery arriving).
 */

export const hero = {
  title: 'From a farm we have visited to your kitchen.',
  body: 'Farmsity will connect Lagos kitchens to farmers our team has visited, starting with restaurants. You order by the cut-off, the farms harvest to order, and every line of your order names the farm.',
};

export const journeySteps: {
  icon: typeof ShieldCheck;
  title: string;
  body: string;
  photo: { src: StaticImageData; alt: string; position?: string } | null;
}[] = [
  {
    icon: ShieldCheck,
    title: 'We visit every farm',
    body: 'Before a farm can sell with us, our team visits it and checks its produce, how it is grown or raised, and how it is handled after harvest. That goes for poultry, egg and fish farms too. The visit costs the farmer nothing.',
    photo: { src: farmersTomatoes, alt: 'Farmers with their tomato harvest', position: '50% 40%' },
  },
  {
    icon: Smartphone,
    title: 'You order by the cut-off',
    body: "Pick from the week's produce, or set a weekly order for each branch. Orders will close on Monday at 6pm for Wednesday, and on Thursday at 6pm for Saturday.",
    photo: { src: kitchenCook, alt: 'A chef at work in a restaurant kitchen', position: '60% 35%' },
  },
  {
    icon: Leaf,
    title: 'Farms harvest to order',
    body: 'Farms harvest what has been ordered, so nothing sits in a market for days. Every order is checked before it leaves.',
    photo: { src: tomatoes, alt: 'Freshly picked tomatoes' },
  },
  {
    icon: Truck,
    title: 'Delivered in your window',
    body: 'Your order will arrive in its delivery window on Wednesday or Saturday morning, before service. Every line on your order shows the farm, the town and the day it was picked.',
    photo: null,
  },
];

/** "What you can count on". The refund rule is still being decided, so that card says so. */
export const promises = [
  {
    icon: ReceiptText,
    title: 'The full price at checkout',
    body: "Your produce, then the service fee and delivery on their own lines, before you pay. It won't change after you pay.",
  },
  {
    icon: ClipboardCheck,
    title: 'Every farm named',
    body: 'Every item traces to its farm, and farms with repeat quality issues are removed.',
  },
  {
    icon: ShieldCheck,
    title: 'If something is wrong',
    body: "We're setting out how replacements and refunds will work, and we'll publish it before we open.",
  },
] as const;

export const closing = {
  title: 'Be first in line when we open.',
  body: "We're starting with Lagos restaurants. Join the waitlist and we'll tell you as soon as we reach your area.",
};
