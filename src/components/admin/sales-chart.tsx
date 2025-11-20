'use client';

import { Bar, BarChart, ResponsiveContainer, XAxis, YAxis, Tooltip } from 'recharts';
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";

const data = [
  { name: 'هفته ۱', total: Math.floor(Math.random() * 5000) + 1000 },
  { name: 'هفته ۲', total: Math.floor(Math.random() * 5000) + 1000 },
  { name: 'هفته ۳', total: Math.floor(Math.random() * 5000) + 1000 },
  { name: 'هفته ۴', total: Math.floor(Math.random() * 5000) + 1000 },
  { name: 'هفته ۵', total: Math.floor(Math.random() * 5000) + 1000 },
  { name: 'هفته ۶', total: Math.floor(Math.random() * 5000) + 1000 },
  { name: 'هفته ۷', total: Math.floor(Math.random() * 5000) + 1000 },
  { name: 'هفته ۸', total: Math.floor(Math.random() * 5000) + 1000 },
  { name: 'هفته ۹', total: Math.floor(Math.random() * 5000) + 1000 },
  { name: 'هفته ۱۰', total: Math.floor(Math.random() * 5000) + 1000 },
  { name: 'هفته ۱۱', total: Math.floor(Math.random() * 5000) + 1000 },
  { name: 'هفته ۱۲', total: Math.floor(Math.random() * 5000) + 1000 },
];

export function SalesChart() {
  return (
    <Card>
        <CardHeader>
            <CardTitle>نمودار فروش</CardTitle>
        </CardHeader>
        <CardContent className="pl-2">
            <ResponsiveContainer width="100%" height={350}>
            <BarChart data={data}>
                <XAxis
                dataKey="name"
                stroke="#888888"
                fontSize={12}
                tickLine={false}
                axisLine={false}
                />
                <YAxis
                stroke="#888888"
                fontSize={12}
                tickLine={false}
                axisLine={false}
                tickFormatter={(value) => `${value / 1000}k`}
                />
                <Tooltip
                  contentStyle={{ 
                    backgroundColor: 'hsl(var(--background))',
                    borderColor: 'hsl(var(--border))',
                    direction: 'rtl',
                  }}
                  itemStyle={{
                    color: 'hsl(var(--foreground))'
                  }}
                  labelStyle={{
                    color: 'hsl(var(--muted-foreground))'
                  }}
                />
                <Bar dataKey="total" fill="hsl(var(--primary))" radius={[4, 4, 0, 0]} />
            </BarChart>
            </ResponsiveContainer>
        </CardContent>
    </Card>
  );
}
