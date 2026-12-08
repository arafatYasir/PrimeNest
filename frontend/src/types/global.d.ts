import type { LucideIcon } from "lucide-react";

export interface Property {
    _id: string;
    title: string;
    description: string;
    propertyType: "House" | "Apartment" | "Condo" | "Land";
    listingType: "For Sale" | "For Rent";
    status: "Available" | "Sold" | "Pending" | "Rejected";
    images: string[];
    price: number;
    area: number;
    beds?: number;
    baths?: number;
    location: {
        lat: number;
        lon: number;
        country: string;
        city: string;
        fullAddress: string;
    };
    yearBuilt: number;
    features?: string[];
    seller: string;
    createdAt: Date;
    updatedAt: Date;
};

export interface PendingProperty extends Omit<Property, "seller"> {
    seller: PopulatedSeller;
}

export interface FooterColumn {
    title: string;
    links: { label: string; href: string }[];
}

export interface ContactInfo {
    icon: LucideIcon;
    title: string;
    subtitle: string;
    informations: {
        type: string;
        value: string;
    }[];
}

export interface AboutUsProblem {
    icon: LucideIcon,
    title: string;
    description: string;
}

export interface AboutUsCorePillar {
    icon: LucideIcon,
    title: string;
    description: string;
}

export interface User {
    _id: string;
    fullName: string;
    email: string;
    phone: string;
    profilePic: string;
    bio: string;
    savedProperties: string[];
    role: string;
}

export interface QuickAction {
    icon: LucideIcon;
    title: string;
    description: string;
    to: string;
}

export interface ActivityItem {
    _id: string;
    userId: string;
    type: string;
    message: string;
    link?: string;
    createdAt: string;
    updatedAt: string;
}

export interface NotificationItem {
    _id: string;
    userId: string;
    type: string;
    message: string;
    link: string;
    isRead: boolean;
    createdAt: string;
    updatedAt: string;
}

export interface AllPropertiesParams {
    page?: number;
    sortBy?: string;
    location?: string;
    propertyType?: string;
    propertyStatus?: string;
    listingType?: string;
    minPrice?: string;
    maxPrice?: string;
    beds?: string;
    baths?: string;
    excludeId?: string;
    limit?: number;
}

export interface SellerInfo {
    _id: string;
    fullName: string;
    email: string;
    phone?: string;
    profilePic?: string;
    bio?: string;
    createdAt: string;
    updatedAt: string;
}

export interface ConversationType {
    _id: string;
    participants: ParticipantPreview[];
    participantHash: string;
    propertyId: string;
    lastMessage?: {
        text: string;
        senderId: string;
        createdAt: string;
    }
    unreadCount: number;
    createdAt: string;
    updatedAt: string;
}

export interface ParticipantPreview {
    _id: string;
    fullName: string;
    email: string;
    phone?: string;
    profilePic?: string;
    bio?: string;
    createdAt: string;
}

export interface Message {
    _id: string;
    conversationId: string;
    senderId: {
        _id: string;
        fullName: string;
        profilePic: string;
    };
    text?: string;
    mediaContent?: string;
    mediaType?: "image" | "video" | "file";
    fileName?: string;
    fileSize?: number;
    createdAt: string;
    updatedAt: string;
}