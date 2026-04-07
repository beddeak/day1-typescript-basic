type Role = "admin" | "normal user" | "streamer";

interface User {
    name: string;
    role: Role;
    age: number;
}

const users: User[] = [
  { name: "김민수", role: "admin", age: 32 },
  { name: "김찬호", role: "streamer", age: 34 },
  { name: "손인욱", role: "streamer", age: 34 },
  { name: "정상길", role: "streamer", age: 34 },
  { name: "엄준식", role: "normal user", age: 38 },
  { name: "김민철", role: "admin", age: 28 },
  { name: "임종인", role: "admin", age: 25 },
  { name: "홍성현", role: "normal user", age: 20 }
];

function printUserinfo(user: User): void {
    console.log(user.name + "/" + user.age)
};

function printAllUserNames(users: User[]): void {
    for (let i = 0; i < users.length; i++) {
        console.log(users[i].name)
    }
}

function checkAdmin(user: User): boolean {
    return user.role === "admin";
}

function printAdmins(users: User[]): void {
    for (let i = 0; i < users.length; i++) {
        const user = users[i];


        if (checkAdmin(user)) {
            console.log(user.name + "/" + user.role);
        }
    }
}

function checkOver30(user: User): boolean {
    return user.age >= 30;
}

function printSpecialUsers(users: User[]): void {
    for (let i = 0; i < users.length; i++) {
        const user = users[i];

        if (checkAdmin(user) || checkOver30(user)) {
            console.log(user.name + "/" + user.role + "/" + user.age)
        }
    }
}

function getAdmins(users: User[]): User[] {
    const Admins: User[] = [];

    for (let i = 0; i < users.length; i++) {
        const user = users[i]

        if (user.role === "admin") {
            Admins.push(user)
        }
    }

    return Admins;
    
}

function getAdminNames(users: User[]): string[] {
    const AdminNames: string[] = [];

    for (let i = 0; i < users.length; i++) {
        const user = users[i]

        if (user.role === "admin") {
            AdminNames.push(user.name)
        }
    }

    return AdminNames
}

function getStreamers(users: User[]): User[] {
    return users.filter((user) => user.role === "streamer");
}

function getUserNames(users: User[]): string[] {
    return users.map((user) => user.name)
}

function getStreamerNames(users: User[]): string[] {
    return users
        .filter((user) => user.role === "streamer")
        .map((user) => user.name)
}

function getOver30Users(users: User[]): User[] {
    return users.filter((user) => user.age >= 30)
}

function getAdminsNames(users: User[]): string[] {
    return users
    .filter((user) => user.role === "admin")
    .map((user) => user.name)
}

function getTotalAge(users: User[]): number {
    return users.reduce((sum, user) => sum + user.age, 0)
}

function countAdmins(users: User[]): number {
    return users
    .filter((user) => user.role === "admin")
    .reduce((count, user) => count + 1, 0)
}

function getRoleCount(users: User[]): { admin: number, streamer: number, normaluser: number} {
    return users.reduce((result, user) => {
        if (user.role === "admin") {
            result.admin++;
        } else if (user.role === "streamer") {
            result.streamer++;
        } else if (user.role === "normal user") {
            result.normaluser++;
        }

        return result
    },
    {
        admin:0,streamer:0,normaluser:0
    }
    );
}