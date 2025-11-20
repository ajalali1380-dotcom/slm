import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { DollarSign, ShoppingCart, Users, Activity } from "lucide-react";

const stats = [
    {
        title: "مجموع فروش",
        value: "۱۲,۵۴۰,۰۰۰ تومان",
        change: "+۲۰.۱٪ از ماه گذشته",
        icon: DollarSign,
        iconColor: "text-green-500",
    },
    {
        title: "سفارشات",
        value: "+۱,۲۳۰",
        change: "+۱۸.۲٪ از ماه گذشته",
        icon: ShoppingCart,
        iconColor: "text-blue-500",
    },
    {
        title: "کاربران جدید",
        value: "+۵۷۳",
        change: "+۱۲.۵٪ از ماه گذشته",
        icon: Users,
        iconColor: "text-purple-500",
    },
    {
        title: "فروش امروز",
        value: "۱,۴۵۰,۰۰۰ تومان",
        change: "+۵٪ از دیروز",
        icon: Activity,
        iconColor: "text-orange-500",
    },
];

export function DashboardStats() {
    return (
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            {stats.map((stat, index) => (
                <Card key={index}>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">{stat.title}</CardTitle>
                        <stat.icon className={`h-4 w-4 text-muted-foreground ${stat.iconColor}`} />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">{stat.value}</div>
                        <p className="text-xs text-muted-foreground">{stat.change}</p>
                    </CardContent>
                </Card>
            ))}
        </div>
    );
}
