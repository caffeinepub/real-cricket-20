import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface LeaderboardEntry {
    matchType: MatchType;
    username: string;
    score: bigint;
    timestamp: Time;
}
export type Time = bigint;
export interface UserProfile {
    name: string;
}
export interface Team {
    bowlingRating: bigint;
    name: string;
    fieldingRating: bigint;
    countryCode: string;
    battingRating: bigint;
}
export enum MatchType {
    quickMatch = "quickMatch",
    challenge = "challenge",
    tournament = "tournament"
}
export enum UserRole {
    admin = "admin",
    user = "user",
    guest = "guest"
}
export interface backendInterface {
    assignCallerUserRole(user: Principal, role: UserRole): Promise<void>;
    getCallerUserProfile(): Promise<UserProfile | null>;
    getCallerUserRole(): Promise<UserRole>;
    getTeams(): Promise<Array<Team>>;
    getTopLeaderboardEntries(): Promise<Array<LeaderboardEntry>>;
    getUserProfile(user: Principal): Promise<UserProfile | null>;
    isCallerAdmin(): Promise<boolean>;
    saveCallerUserProfile(profile: UserProfile): Promise<void>;
    submitScore(username: string, score: bigint, matchType: MatchType): Promise<void>;
}
