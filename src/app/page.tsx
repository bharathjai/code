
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
import { Code, Shield, Users, UserPlus } from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { addUserToTeam, isTeamFull, validateTeamPassword, teamExists } from "@/lib/team-data";
import VideoBackground from "@/components/VideoBackground";

const joinTeamFormSchema = z.object({
  username: z.string().min(2, "Username must be at least 2 characters."),
  teamName: z.string().min(2, "Team name must be at least 2 characters."),
  password: z.string().min(1, "Password is required."),
});

const createTeamFormSchema = z.object({
  username: z.string().min(2, "Username must be at least 2 characters."),
  newTeamName: z.string().min(2, "New team name must be at least 2 characters."),
  newPassword: z.string().min(4, "Password must be at least 4 characters."),
});

const adminFormSchema = z.object({
    username: z.literal("admin", {
        errorMap: () => ({ message: "Invalid admin username." }),
    }),
    password: z.string().min(1, "Password is required."),
});

export default function LoginPage() {
  const router = useRouter();
  const { setUser } = useUser();

  const joinTeamForm = useForm<z.infer<typeof joinTeamFormSchema>>({
    resolver: zodResolver(joinTeamFormSchema),
    defaultValues: { username: "", teamName: "", password: "" },
  });

  const createTeamForm = useForm<z.infer<typeof createTeamFormSchema>>({
    resolver: zodResolver(createTeamFormSchema),
    defaultValues: { username: "", newTeamName: "", newPassword: "" },
  });

  const adminForm = useForm<z.infer<typeof adminFormSchema>>({
      resolver: zodResolver(adminFormSchema),
      defaultValues: { username: "admin", password: "" }
  });

  async function onJoinTeamSubmit(values: z.infer<typeof joinTeamFormSchema>) {
    // Set user first, then perform DB operations
    setUser({ username: values.username, teamName: values.teamName });
    
    try {
        const exists = await teamExists(values.teamName);
        if (!exists) {
            joinTeamForm.setError("teamName", { type: "manual", message: "This team does not exist." });
            setUser(null); // Rollback user state
            return;
        }

        const full = await isTeamFull(values.teamName, values.username);
        if (full) {
            joinTeamForm.setError("teamName", { type: "manual", message: "This team is already full." });
            setUser(null); // Rollback
            return;
        }

        const validPassword = await validateTeamPassword(values.teamName, values.password);
        if (!validPassword) {
            joinTeamForm.setError("password", { type: "manual", message: "Incorrect team password." });
            setUser(null); // Rollback
            return;
        }
        
        await addUserToTeam(values.teamName, values.username);
        router.push("/dashboard");

    } catch (error) {
        console.error("Join team failed:", error);
        joinTeamForm.setError("root", { type: "manual", message: "An unexpected error occurred." });
        setUser(null); // Rollback on error
    }
  }

  async function onCreateTeamSubmit(values: z.infer<typeof createTeamFormSchema>) {
     // Set user first, then perform DB operations
    setUser({ username: values.username, teamName: values.newTeamName });

    try {
        const exists = await teamExists(values.newTeamName);
        if (exists) {
            createTeamForm.setError("newTeamName", { type: "manual", message: "Team name already taken." });
            setUser(null); // Rollback
            return;
        }
        
        await addUserToTeam(values.newTeamName, values.username, values.newPassword);
        router.push("/dashboard");

    } catch (error) {
        console.error("Create team failed:", error);
        createTeamForm.setError("root", { type: "manual", message: "An unexpected error occurred." });
        setUser(null); // Rollback on error
    }
  }

  function onAdminSubmit(values: z.infer<typeof adminFormSchema>) {
      if (values.password !== '9489890596') {
          adminForm.setError("password", {
              type: "manual",
              message: "Incorrect admin password."
          });
          return;
      }
      setUser({username: values.username, teamName: "Admins", isAdmin: true});
      router.push("/dashboard");
  }

  return (
    <>
    <VideoBackground />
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
                        <Tabs defaultValue="join-team" className="w-full">
                            <TabsList className="grid w-full grid-cols-2">
                                <TabsTrigger value="join-team" className="gap-2"><Users className="h-4 w-4"/>Join Team</TabsTrigger>
                                <TabsTrigger value="create-team" className="gap-2"><UserPlus className="h-4 w-4"/>Create Team</TabsTrigger>
                            </TabsList>
                            <TabsContent value="join-team">
                                <CardHeader>
                                <CardTitle>Join an Existing Team</CardTitle>
                                <CardDescription>Enter your username, team name, and the team's password.</CardDescription>
                                </CardHeader>
                                <CardContent>
                                    <Form {...joinTeamForm}>
                                        <form onSubmit={joinTeamForm.handleSubmit(onJoinTeamSubmit)} className="space-y-4">
                                             <FormField control={joinTeamForm.control} name="username" render={({ field }) => (
                                                <FormItem>
                                                    <FormLabel>Username</FormLabel>
                                                    <FormControl><Input placeholder="Enter your username" {...field} /></FormControl>
                                                    <FormMessage />
                                                </FormItem>
                                            )} />
                                            <FormField control={joinTeamForm.control} name="teamName" render={({ field }) => (
                                                <FormItem>
                                                    <FormLabel>Team Name</FormLabel>
                                                    <FormControl><Input placeholder="Enter your team's name" {...field} /></FormControl>
                                                    <FormMessage />
                                                </FormItem>
                                            )} />
                                            <FormField control={joinTeamForm.control} name="password" render={({ field }) => (
                                                <FormItem>
                                                    <FormLabel>Team Password</FormLabel>
                                                    <FormControl><Input type="password" placeholder="Enter team password" {...field} /></FormControl>
                                                    <FormMessage />
                                                </FormItem>
                                            )} />
                                            <Button type="submit" className="w-full font-bold" size="lg" disabled={joinTeamForm.formState.isSubmitting}>
                                                {joinTeamForm.formState.isSubmitting ? "Joining..." : "Join The Borderland"}
                                            </Button>
                                        </form>
                                    </Form>
                                </CardContent>
                            </TabsContent>
                            <TabsContent value="create-team">
                                <CardHeader>
                                    <CardTitle>Create a New Team</CardTitle>
                                    <CardDescription>Choose a unique team name and a password for your new team.</CardDescription>
                                </CardHeader>
                                <CardContent>
                                     <Form {...createTeamForm}>
                                        <form onSubmit={createTeamForm.handleSubmit(onCreateTeamSubmit)} className="space-y-4">
                                            <FormField control={createTeamForm.control} name="username" render={({ field }) => (
                                                <FormItem>
                                                    <FormLabel>Your Username</FormLabel>
                                                    <FormControl><Input placeholder="Enter your username" {...field} /></FormControl>
                                                    <FormMessage />
                                                </FormItem>
                                            )} />
                                            <FormField control={createTeamForm.control} name="newTeamName" render={({ field }) => (
                                                <FormItem>
                                                    <FormLabel>New Team Name</FormLabel>
                                                    <FormControl><Input placeholder="Choose a unique team name" {...field} /></FormControl>
                                                    <FormMessage />
                                                </FormItem>
                                            )} />
                                            <FormField control={createTeamForm.control} name="newPassword" render={({ field }) => (
                                                <FormItem>
                                                    <FormLabel>New Team Password</FormLabel>
                                                    <FormControl><Input type="password" placeholder="Create a password for your team" {...field} /></FormControl>
                                                    <FormMessage />
                                                </FormItem>
                                            )} />
                                            <Button type="submit" className="w-full font-bold" size="lg" disabled={createTeamForm.formState.isSubmitting}>
                                                {createTeamForm.formState.isSubmitting ? "Creating..." : "Create Team & Enter"}
                                            </Button>
                                        </form>
                                    </Form>
                                </CardContent>
                            </TabsContent>
                        </Tabs>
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
                                    <FormField
                                        control={adminForm.control}
                                        name="password"
                                        render={({ field }) => (
                                        <FormItem>
                                            <FormLabel>Admin Password</FormLabel>
                                            <FormControl>
                                                <Input type="password" placeholder="Enter admin password" {...field} />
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
    </>
  );
}
