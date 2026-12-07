export declare enum MemberStatus {
    ACTIVE = "ACTIVE",
    SUSPENDED = "SUSPENDED"
}
export declare class Member {
    id: number;
    firstName: string;
    lastName: string;
    email: string;
    status: MemberStatus;
}
