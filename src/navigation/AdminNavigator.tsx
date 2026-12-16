import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { DashboardScreen } from '../screens/admin/DashboardScreen';
import { DebtorsAgeingScreen } from '../screens/admin/DebtorsAgeingScreen';
import { PartiesScreen } from '../screens/admin/PartiesScreen';
import { ReportsScreen } from '../screens/admin/ReportsScreen';
import { ReportDetailScreen } from '../screens/admin/ReportDetailScreen';
import { UsersPermissionsScreen } from '../screens/admin/UsersPermissionsScreen';
import { CompanySettingsScreen } from '../screens/admin/CompanySettingsScreen';
import { PartyLedgerScreen } from '../screens/user/PartyLedgerScreen';
import { SalesBillViewScreen } from '../screens/user/SalesBillViewScreen';
import { ReceiptViewScreen } from '../screens/user/ReceiptViewScreen';
import { BillsListScreen } from '../screens/user/BillsListScreen';
import { CustomTabBar } from './TabBar';

const Tab = createBottomTabNavigator();
const HomeStack = createNativeStackNavigator();
const PartiesStack = createNativeStackNavigator();
const ReportsStack = createNativeStackNavigator();

function AdminHomeStack() {
  return (
    <HomeStack.Navigator screenOptions={{ headerShown: false }}>
      <HomeStack.Screen name="DashboardMain" component={DashboardScreen} />
      <HomeStack.Screen name="DebtorsAgeing" component={DebtorsAgeingScreen} />
      <HomeStack.Screen name="PartyLedger" component={PartyLedgerScreen} />
      <HomeStack.Screen name="SalesBillView" component={SalesBillViewScreen} />
      <HomeStack.Screen name="ReceiptView" component={ReceiptViewScreen} />
      <HomeStack.Screen name="BillsList" component={BillsListScreen} />
      <HomeStack.Screen name="ReportDetail" component={ReportDetailScreen} />
    </HomeStack.Navigator>
  );
}

function AdminPartiesStack() {
  return (
    <PartiesStack.Navigator screenOptions={{ headerShown: false }}>
      <PartiesStack.Screen name="PartiesList" component={PartiesScreen} />
      <PartiesStack.Screen name="PartyLedger" component={PartyLedgerScreen} />
      <PartiesStack.Screen name="SalesBillView" component={SalesBillViewScreen} />
      <PartiesStack.Screen name="ReceiptView" component={ReceiptViewScreen} />
    </PartiesStack.Navigator>
  );
}

function AdminReportsStack() {
  return (
    <ReportsStack.Navigator screenOptions={{ headerShown: false }}>
      <ReportsStack.Screen name="ReportsHome" component={ReportsScreen} />
      <ReportsStack.Screen name="DebtorsAgeing" component={DebtorsAgeingScreen} />
      <ReportsStack.Screen name="ReportDetail" component={ReportDetailScreen} />
      <ReportsStack.Screen name="PartyLedger" component={PartyLedgerScreen} />
      <ReportsStack.Screen name="SalesBillView" component={SalesBillViewScreen} />
      <ReportsStack.Screen name="ReceiptView" component={ReceiptViewScreen} />
    </ReportsStack.Navigator>
  );
}

export function AdminNavigator() {
  return (
    <Tab.Navigator
      tabBar={(props) => <CustomTabBar {...props} />}
      screenOptions={{ headerShown: false }}
    >
      <Tab.Screen name="Home" component={AdminHomeStack} />
      <Tab.Screen name="Parties" component={AdminPartiesStack} />
      <Tab.Screen name="Reports" component={AdminReportsStack} />
      <Tab.Screen name="Users" component={UsersPermissionsScreen} />
      <Tab.Screen name="Settings" component={CompanySettingsScreen} />
    </Tab.Navigator>
  );
}
