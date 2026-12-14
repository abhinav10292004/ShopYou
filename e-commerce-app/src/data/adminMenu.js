import { CreditCard, FileText, Folder, FolderPlus, Headset, MessageSquare, Package, PackagePlus, RefreshCcw, RotateCcw, ShieldCheck, ShoppingBag, TicketPercent, Truck, Warehouse } from "lucide-react";

const adminMenu = [
    {
        title: "STORE MANAGEMENT",
        items: [
            { name: "Add Product", icon: PackagePlus },
            { name: "Manage Product", icon: Package },
            { name: "Add Category", icon: FolderPlus },
            { name: "Manage Category", icon: Folder },
            { name: "Inventory Management", icon: Warehouse },
            { name: "Order Management", icon: ShoppingBag }
        ]
    },
    {
        title: "CUSTOMER & PROMOTIONS",
        items: [
            { name: "Coupons & Discounts", icon: TicketPercent },
            { name: "Review Management", icon: MessageSquare },
            { name: "Returns & Refund Management", icon: RefreshCcw }
        ]
    },
    {
        title: "POLICIES & INFORMATION",
        items: [
            { name: "Shipping Policy", icon: Truck },
            { name: "Return & Refund Policy", icon: RotateCcw },
            { name: "Privacy Policy", icon: ShieldCheck },
            { name: "Terms & Conditions", icon: FileText },
            { name: "Payment Policy", icon: CreditCard },
            { name: "Help & Support", icon: Headset }
        ]
    }
]

export default adminMenu;