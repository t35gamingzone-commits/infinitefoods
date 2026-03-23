import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface MenuItem {
    id: bigint;
    name: string;
    isAvailable: boolean;
    description: string;
    category: string;
    isVeg: boolean;
    price: bigint;
}
export interface UserProfile {
    name: string;
}
export enum UserRole {
    admin = "admin",
    user = "user",
    guest = "guest"
}
export interface backendInterface {
    addMenuItem(item: MenuItem): Promise<bigint>;
    assignCallerUserRole(user: Principal, role: UserRole): Promise<void>;
    deleteMenuItem(id: bigint): Promise<void>;
    getAllCategories(): Promise<Array<string>>;
    getAllMenuItems(): Promise<Array<MenuItem>>;
    getCallerUserProfile(): Promise<UserProfile | null>;
    getCallerUserRole(): Promise<UserRole>;
    getMenuByAvailability(isAvailable: boolean): Promise<Array<MenuItem>>;
    getMenuByName(searchTerm: string): Promise<Array<MenuItem>>;
    getMenuByPriceRange(minPrice: bigint, maxPrice: bigint): Promise<Array<MenuItem>>;
    getMenuByVeg(isVeg: boolean): Promise<Array<MenuItem>>;
    getMenuItemById(id: bigint): Promise<MenuItem | null>;
    getMenuItemsByCategory(category: string): Promise<Array<MenuItem>>;
    getMenuItemsByPriceHighToLow(): Promise<Array<MenuItem>>;
    getMenuItemsByPriceLowToHigh(): Promise<Array<MenuItem>>;
    getUserProfile(user: Principal): Promise<UserProfile | null>;
    isCallerAdmin(): Promise<boolean>;
    saveCallerUserProfile(profile: UserProfile): Promise<void>;
    updateMenuItem(id: bigint, updatedItem: MenuItem): Promise<void>;
}
