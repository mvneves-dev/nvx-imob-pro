import type { ClientLead, Property } from '../types/realEstate';
export interface PropertyMatch { propertyId: string; score: number; matched: string[]; mismatches: string[]; eligible: boolean }
export function calculatePropertyMatch(client: ClientLead, property: Property): PropertyMatch {
 const p = client.searchProfile; const matched: string[] = []; const mismatches: string[] = []; const criteria: Array<[string, boolean]> = [
 ['finalidade', (property.purpose === p.purpose || property.purpose === 'ambos') && property.status === 'disponivel'], ['tipo', p.propertyTypes.length === 0 || p.propertyTypes.includes(property.type)],
 ['faixa de preço', (() => { const price = p.purpose === 'venda' ? property.salePrice : property.rentPrice; return price !== undefined && price >= p.minPrice && price <= p.maxPrice; })()],
 ['bairro/cidade', p.neighborhoods.length === 0 || p.neighborhoods.some(n => n.toLocaleLowerCase('pt-BR') === property.neighborhood.toLocaleLowerCase('pt-BR') || n.toLocaleLowerCase('pt-BR') === property.city.toLocaleLowerCase('pt-BR'))],
 ['quartos mínimos', property.bedrooms >= p.minBedrooms], ['área mínima', property.areaPrivate >= p.minArea], ['vagas', property.parkingSpots >= p.minParking], ['pet', !p.hasPets || property.acceptsPets], ['financiamento', !p.requiresFinancing || property.acceptsFinancing]];
 for (const [name, ok] of criteria) (ok ? matched : mismatches).push(name);
 const score = Math.round(matched.length / criteria.length * 100);
 return { propertyId: property.id, score, matched, mismatches, eligible: criteria[0][1] && criteria[1][1] && criteria[2][1] };
}
export const getTopMatchesForClient = (client: ClientLead, properties: Property[], minScore = 0): Array<PropertyMatch & { property: Property }> => properties.map(property => ({ ...calculatePropertyMatch(client, property), property })).filter(match => match.score >= minScore).sort((a, b) => b.score - a.score);
export const getTopClientsForProperty = (property: Property, clients: ClientLead[], minScore = 0): Array<PropertyMatch & { client: ClientLead }> => clients.map(client => ({ ...calculatePropertyMatch(client, property), client })).filter(match => match.score >= minScore).sort((a, b) => b.score - a.score);
