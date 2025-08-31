
"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import * as z from "zod";
import { useRouter } from "next/navigation";
import { useUser } from "@/context/UserContext";

import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Code, Shield, Users } from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { addUserToTeam, isTeamFull, validateTeamPassword } from "@/lib/team-data";

const participantFormSchema = z.object({
  username: z.string().min(2, {
    message: "Username must be at least 2 characters.",
  }),
  teamName: z.string().min(2, {
    message: "Team name must be at least 2 characters.",
  }),
  password: z.string().min(4, {
      message: "Password must be at least 4 characters."
  })
});

const adminFormSchema = z.object({
    username: z.literal("admin", {
        errorMap: () => ({ message: "Invalid admin username." }),
    }),
});

export default function LoginPage() {
  const router = useRouter();
  const { setUser } = useUser();

  const participantForm = useForm<z.infer<typeof participantFormSchema>>({
    resolver: zodResolver(participantFormSchema),
    defaultValues: {
      username: "",
      teamName: "",
      password: "",
    },
  });

  const adminForm = useForm<z.infer<typeof adminFormSchema>>({
      resolver: zodResolver(adminFormSchema),
      defaultValues: {
          username: "admin",
      }
  })

  function onParticipantSubmit(values: z.infer<typeof participantFormSchema>) {
    if (isTeamFull(values.teamName, values.username)) {
      participantForm.setError("teamName", {
        type: "manual",
        message: "This team already has 3 members. Please check the team name or create a new one.",
      });
      return;
    }

    if (!validateTeamPassword(values.teamName, values.password)) {
        participantForm.setError("password", {
            type: "manual",
            message: "Incorrect password for this team. If creating a new team, this will be the password."
        });
        return;
    }

    addUserToTeam(values.teamName, values.username, values.password);
    setUser({ username: values.username, teamName: values.teamName });
    router.push("/dashboard");
  }

  function onAdminSubmit(values: z.infer<typeof adminFormSchema>) {
      setUser({username: values.username, teamName: "Admins"});
      router.push("/dashboard");
  }

  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-4">
        <div className="w-full max-w-md">
            <div className="flex justify-center mb-6">
                <div className="mx-auto bg-primary rounded-full p-3 w-fit">
                    <Code className="h-8 w-8 text-primary-foreground" />
                </div>
            </div>
            <h1 className="font-headline text-4xl font-bold text-center">BorderlandCoder</h1>
            <p className="text-muted-foreground text-center mb-8">Welcome to the Code in Borderland event.</p>

            <Tabs defaultValue="participant" className="w-full">
                <TabsList className="grid w-full grid-cols-2">
                    <TabsTrigger value="participant" className="gap-2"><Users className="h-4 w-4"/>Participant</TabsTrigger>
                    <TabsTrigger value="admin" className="gap-2"><Shield className="h-4 w-4"/>Admin</TabsTrigger>
                </TabsList>
                <TabsContent value="participant">
                    <Card className="shadow-2xl shadow-primary/10">
                        <CardHeader>
                        <CardTitle>Join or Create a Team</CardTitle>
                        <CardDescription>Enter a team name. If it exists, enter its password. If not, your password will create a new team.</CardDescription>
                        </CardHeader>
                        <CardContent>
                        <Form {...participantForm}>
                            <form onSubmit={participantForm.handleSubmit(onParticipantSubmit)} className="space-y-4">
                            <FormField
                                control={participantForm.control}
                                name="username"
                                render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Username</FormLabel>
                                    <FormControl>
                                    <Input placeholder="Enter your username" {...field} />
                                    </FormControl>
                                    <FormMessage />
                                </FormItem>
                                )}
                            />
                            <FormField
                                control={participantForm.control}
                                name="teamName"
                                render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Team Name</FormLabel>
                                    <FormControl>
                                    <Input placeholder="Enter your team name" {...field} />
                                    </FormControl>
                                    <FormMessage />
                                </FormItem>
                                )}
                            />
                             <FormField
                                control={participantForm.control}
                                name="password"
                                render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Team Password</FormLabel>
                                    <FormControl>
                                    <Input type="password" placeholder="Enter team password" {...field} />
                                    </FormControl>
                                    <FormMessage />
                                </FormItem>
                                )}
                            />
                            <Button type="submit" className="w-full font-bold" size="lg">
                                Join The Borderland
                            </Button>
                            </form>
                        </Form>
                        </CardContent>
                    </Card>
                </TabsContent>
                <TabsContent value="admin">
                     <Card className="shadow-2xl shadow-primary/10">
                        <CardHeader>
                        <CardTitle>Admin Login</CardTitle>
                        <CardDescription>Access the admin dashboard to manage the contest.</CardDescription>
                        </CardHeader>
                        <CardContent>
                            <Form {...adminForm}>
                                <form onSubmit={adminForm.handleSubmit(onAdminSubmit)} className="space-y-6">
                                    <FormField
                                        control={adminForm.control}
                                        name="username"
                                        render={({ field }) => (
                                        <FormItem>
                                            <FormLabel>Admin Username</FormLabel>
                                            <FormControl>
                                                <Input {...field} readOnly className="bg-muted/50" />
                                            </FormControl>
                                            <FormMessage />
                                        </FormItem>
                                        )}
                                    />
                                    <Button type="submit" className="w-full font-bold" size="lg">
                                        <Shield className="mr-2 h-5 w-5" />
                                        Login as Admin
                                    </Button>
                                </form>
                            </Form>
                        </CardContent>
                    </Card>
                </TabsContent>
            </Tabs>
        </div>

      <footer className="mt-8 text-sm text-muted-foreground">
        <p>&copy; {new Date().getFullYear()} BorderlandCoder. All rights reserved.</p>
      </footer>
    </main>
  );
}
