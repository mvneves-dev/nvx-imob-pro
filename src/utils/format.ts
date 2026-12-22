import type { PropertyVisit } from '../types/realEstate';
export const formatBRL = (value: number): string => new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(value);
export const formatDateBR = (value: string): string => new Intl.DateTimeFormat('pt-BR').format(new Date(`${value.slice(0, 10)}T12:00:00`));
export const formatArea = (m2: number): string => `${new Intl.NumberFormat('pt-BR', { maximumFractionDigits: 1 }).format(m2)} m²`;
export const formatPercent = (value: number): string => `${new Intl.NumberFormat('pt-BR', { maximumFractionDigits: 2 }).format(value)}%`;
export const generateId = (): string => globalThis.crypto?.randomUUID?.() ?? `${Date.now()}-${Math.random().toString(36).slice(2)}`;
export const calculateRentSplit = (rent: number, condo: number, iptu: number, adminFeePercent: number) => { const adminFeeAmount = Math.round(rent * adminFeePercent) / 100; return { rentAmount: rent, condoAmount: condo, iptuAmount: iptu, adminFeeAmount, ownerPayoutAmount: rent - adminFeeAmount, totalTenantAmount: rent + condo + iptu }; };
export const hasVisitConflict = (visits: PropertyVisit[], candidate: Pick<PropertyVisit, 'propertyId' | 'brokerId' | 'date' | 'time' | 'status'>, ignoreId?: string): boolean => visits.some(v => v.id !== ignoreId && v.date === candidate.date && v.time === candidate.time && !['cancelada', 'nao_compareceu'].includes(v.status) && (v.propertyId === candidate.propertyId || v.brokerId === candidate.brokerId));
