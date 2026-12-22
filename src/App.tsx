import { useEffect, useMemo, useState } from 'react';
import { DashboardView } from './components/dashboard/DashboardView';
import { ContractsView } from './components/contracts/ContractsView';
import { LeadsVisitsView } from './components/leads/LeadsVisitsView';
import { MatchingView } from './components/matching/MatchingView';
import { PropertyDetailDrawer } from './components/properties/PropertyDetailDrawer';
import { PropertyFormModal } from './components/properties/PropertyFormModal';
import { PropertiesView } from './components/properties/PropertiesView';
import { RentalsView } from './components/rentals/RentalsView';
import { SettingsView } from './components/settings/SettingsView';
import { FinancingSimulatorView } from './components/simulator/FinancingSimulatorView';
import { Sidebar, type Screen } from './components/layout/Sidebar';
import { TopHeader } from './components/layout/TopHeader';
import { useRealEstateStore } from './hooks/useRealEstateStore';
import type { Property } from './types/realEstate';
import { getTopMatchesForClient } from './utils/matching';

export default function App(){
 const store=useRealEstateStore();
 const [screen,setScreen]=useState<Screen>('Dashboard');
 const [mobileOpen,setMobileOpen]=useState(false);
 const [detail,setDetail]=useState<Property>();
 const [form,setForm]=useState<Property>();
 const [formOpen,setFormOpen]=useState(false);
 const [preset,setPreset]=useState<Property>();
 const [matchingLeadId,setMatchingLeadId]=useState<string>();
 const isBroker=store.activeRole==='broker';
 const canEditProperty=store.activeRole==='admin'||isBroker;
 const visibleProperties=isBroker?store.properties.filter(p=>p.brokerId===store.activeBrokerId):store.properties;
 const visibleClients=isBroker?store.clients.filter(c=>c.brokerId===store.activeBrokerId):store.clients;
 const visibleVisits=isBroker?store.visits.filter(v=>v.brokerId===store.activeBrokerId):store.visits;
 const pendingVisits=visibleVisits.filter(v=>['agendada','confirmada'].includes(v.status)).length;
 const lateInvoices=store.invoices.filter(i=>i.status==='atrasado'||i.status==='pago_inquilino').length;
 const matchCount=useMemo(()=>visibleClients.reduce((sum,c)=>sum+getTopMatchesForClient(c,visibleProperties,75).length,0),[visibleClients,visibleProperties]);
 useEffect(()=>{const onLeadMatch=(event:Event)=>{const custom=event as CustomEvent<string>;setMatchingLeadId(custom.detail);setScreen('Matching');};const onScreen=(event:Event)=>{const custom=event as CustomEvent<Screen>;setScreen(custom.detail);};window.addEventListener('nvx-go-matching',onLeadMatch);window.addEventListener('nvx-go-screen',onScreen);return()=>{window.removeEventListener('nvx-go-matching',onLeadMatch);window.removeEventListener('nvx-go-screen',onScreen);};},[]);
 const createProperty=()=>{setForm({id:crypto.randomUUID(),code:`IMV-${Math.max(100,...store.properties.map(p=>Number(p.code.replace('IMV-',''))||0))+1}`,title:'',type:'apartamento',purpose:'venda',status:'disponivel',ownerId:store.owners[0]?.id??'',brokerId:isBroker?store.activeBrokerId:store.brokers[0]?.id??'',address:'',neighborhood:'',city:'São Paulo',state:'SP',zipCode:'',areaPrivate:0,areaTotal:0,bedrooms:0,suites:0,bathrooms:1,parkingSpots:0,salePrice:0,rentPrice:0,condoFee:0,iptuMonthly:0,acceptsFinancing:true,acceptsPets:false,furnished:false,features:[],description:'',coverColor:'#77879a',photos:[],createdAt:new Date().toISOString().slice(0,10)});setFormOpen(true);};
 const simulate=(property:Property)=>{setPreset(property);setDetail(undefined);setScreen('Simulador SAC/Price');};
 return <div className="app-shell">
  <Sidebar active={screen} onNavigate={next=>{setScreen(next);if(next==='Matching')setMatchingLeadId(undefined);}} role={store.activeRole} setRole={role=>{store.setActiveRole(role);if(role==='broker'&&screen==='Aluguéis & Repasses')setScreen('Dashboard');}} brokerId={store.activeBrokerId} setBrokerId={store.setActiveBrokerId} brokers={store.brokers} counts={{properties:visibleProperties.filter(p=>p.status==='disponivel').length,matches:matchCount,visits:pendingVisits,invoices:lateInvoices}} open={mobileOpen} close={()=>setMobileOpen(false)}/>
  <div className="main-column"><TopHeader title={screen} properties={visibleProperties} owners={store.owners} clients={visibleClients} canCreate={canEditProperty} onCreate={createProperty} onOpenProperty={setDetail} menu={()=>setMobileOpen(true)}/>
   <main className="workspace">
    {screen==='Dashboard'&&<DashboardView state={{...store,clients:visibleClients,visits:visibleVisits}} role={store.activeRole} activeBrokerId={store.activeBrokerId} openProperty={setDetail} goMatching={()=>{setMatchingLeadId(undefined);setScreen('Matching');}}/>}
    {screen==='Imóveis'&&<PropertiesView properties={visibleProperties} canEdit={canEditProperty} onOpen={setDetail} onCreate={createProperty} onSimulate={simulate}/>}
    {screen==='Matching'&&<MatchingView state={{...store,properties:visibleProperties,clients:visibleClients}} initialClientId={matchingLeadId} openProperty={setDetail} simulate={simulate}/>}
    {screen==='Simulador SAC/Price'&&<FinancingSimulatorView properties={visibleProperties} preset={preset} clearPreset={()=>setPreset(undefined)}/>}
    {screen==='Leads & Visitas'&&<LeadsVisitsView leads={visibleClients} visits={visibleVisits} conflictVisits={store.visits} properties={visibleProperties} brokers={store.brokers} role={store.activeRole} activeBrokerId={store.activeBrokerId} setStage={store.setLeadStage} saveLead={store.saveClient} deleteLead={store.deleteClient} saveVisit={store.saveVisit} setVisitStatus={store.setVisitStatus} deleteVisit={store.deleteVisit} openProperty={setDetail} openMatching={id=>{setMatchingLeadId(id);setScreen('Matching');}}/>}
    {screen==='Contratos'&&<ContractsView state={{...store,clients:visibleClients}} properties={visibleProperties} clients={visibleClients} owners={store.owners} role={store.activeRole} activeBrokerId={store.activeBrokerId} save={store.saveContract} activate={store.activateContract} closeContract={store.closeContract} saveSignature={store.saveSignature} openProperty={setDetail}/>}
    {screen==='Aluguéis & Repasses'&&store.activeRole!=='broker'&&<RentalsView state={store} properties={store.properties} clients={store.clients} owners={store.owners} role={store.activeRole} createInvoice={store.createInvoice} markPaid={store.markInvoicePaid} transfer={store.confirmOwnerTransfer} overdue={store.markInvoiceOverdue} deleteInvoice={store.deleteInvoice} openProperty={setDetail}/>}
    {screen==='Configurações'&&<SettingsView state={store} role={store.activeRole} updateAgency={store.updateAgency} saveBroker={store.saveBroker} deleteBroker={store.deleteBroker} saveOwner={store.saveOwner} deleteOwner={store.deleteOwner} exportBackup={store.exportBackup} importBackup={store.importBackup} restoreSeed={store.restoreSeed}/>}
   </main>
  </div>
  {detail&&<PropertyDetailDrawer property={detail} state={{...store,clients:visibleClients}} canEdit={canEditProperty} close={()=>setDetail(undefined)} edit={()=>{setForm(detail);setDetail(undefined);setFormOpen(true);}} setStatus={status=>store.setPropertyStatus(detail.id,status)} addPhoto={url=>store.addPropertyPhoto(detail.id,url)} removePhoto={url=>store.removePropertyPhoto(detail.id,url)} simulate={()=>simulate(detail)}/>}
  {formOpen&&<PropertyFormModal property={form} owners={store.owners} brokers={isBroker?store.brokers.filter(b=>b.id===store.activeBrokerId):store.brokers} close={()=>setFormOpen(false)} save={store.saveProperty}/>}
 </div>;
}
