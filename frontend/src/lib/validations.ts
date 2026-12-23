import * as z from "zod";

// Contact Form Schema
export const contactSchema = z.object({
    fullName: z.string().trim().min(1, "Full name is required.").min(3, "Full name must be at least 3 characters."),
    email: z.string().trim().min(1, "Email address is required.").email("Please enter a valid email address."),
    phone: z.string().regex(
        /^[\d\s+().-]{10,15}$/,
        "Phone number must be 10-15 characters (digits, spaces, dashes, parentheses, dots, plus sign only)"
    ),
    subject: z.string().trim().min(1, "Subject is required.").min(3, "Subject must be at least 3 characters."),
    message: z.string().trim().min(1, "Message is required.").min(10, "Message must be at least 10 characters.")
});

export type ContactFormValues = z.infer<typeof contactSchema>;

// User Agent Profile Schema
export const profileSchema = z.object({
    fullName: z.string().trim().min(3, "Full name must be at least 3 characters."),
    email: z.string().trim().email("Invalid email address"),
    phone: z.string().trim().regex(
        /^[\d\s+().-]{10,15}$/,
        "Phone number must be 10-15 characters (digits, spaces, dashes, parentheses, dots, plus sign only)"
    ),
    bio: z.string().trim().min(80, "Bio must be at least 80 characters long."),
    profilePic: z.string().optional()
});
export type ProfileFormValues = z.infer<typeof profileSchema>;

// Property Schema
export const propertySchema = z.object({
    title: z.string().trim().min(10, "Title must be at least 10 characters"),
    description: z.string().trim().min(100, "Description must be at least 100 characters"),
    propertyType: z.enum(["House", "Apartment", "Condo", "Land"]),
    listingType: z.enum(["For Sale", "For Rent"]),
    price: z.number("Price must be a number").min(10, "Price must be at least 10"),
    area: z.number("Area must be a number").min(10, "Area must be at least 10"),
    yearBuilt: z.number("Year must be a number").min(1800, "Year must be at least 1800"),
    beds: z.number("Beds must be a number").min(1, "At least 1 bed is required").optional(),
    baths: z.number("Baths must be a number").min(1, "At least 1 bath is required").optional(),
    country: z.string().trim().min(4, "Country must be at least 4 characters"),
    city: z.string().trim().min(1, "City must be at least 1 character"),
    fullAddress: z.string().trim().min(10, "Address must be at least 10 characters"),
    lat: z.number("Latitude must be a number"),
    lon: z.number("Longitude must be a number"),
    features: z.array(z.string()).min(2, "You must add at least 2 features").max(10, "You can add 10 features maximum"),
    images: z.array(z.file()).min(2, "You must upload at least 2 images").max(10, "You can upload 10 images maximum"),
});
export type PropertyFormValues = z.infer<typeof propertySchema>;

export const propertyEditSchema = propertySchema.extend({
    images: z.array(z.file()).optional(),
});
export type PropertyEditFormValues = z.infer<typeof propertyEditSchema>;

// Inbox Message Schema
export const messageSchema = z.object({
    text: z.string(),
    file: z.instanceof(File).optional()
});
export type MessageValues = z.infer<typeof messageSchema>;
