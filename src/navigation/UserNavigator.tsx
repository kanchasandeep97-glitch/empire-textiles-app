import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { UserHomeScreen } from '../screens/user/UserHomeScreen';
import { SalesBillViewScreen } from '../screens/user/SalesBillViewScreen';
import { BillsListScreen } from '../screens/user/BillsListScreen';
import { ReceiptViewScreen } from '../screens/user/ReceiptViewScreen';
import { PartyLedgerScreen } from '../screens/user/PartyLedgerScreen';
import { StockPricesScreen } from '../screens/user/StockPricesScreen';
import { DispatchTrackingScreen } from '../screens/user/DispatchTrackingScreen';
import { CustomTabBar } from './TabBar';

const Tab = createBottomTabNavigator();
const HomeStack = createNativeStackNavigator();
const BillsStack = createNativeStackNavigator();
const LedgerStack = createNativeStackNavigator();

function UserHomeStack() {
  return (
    <HomeStack.Navigator screenOptions={{ headerShown: false }}>
      <HomeStack.Screen name="UserHomeMain" component={UserHomeScreen} />
      <HomeStack.Screen name="BillsList" component={BillsListScreen} />
      <HomeStack.Screen name="SalesBillView" component={SalesBillViewScreen} />
      <HomeStack.Screen name="ReceiptView" component={ReceiptViewScreen} />
      <HomeStack.Screen name="PartyLedger" component={PartyLedgerScreen} />
    </HomeStack.Navigator>
  );
}

function UserBillsStack() {
  return (
    <BillsStack.Navigator screenOptions={{ headerShown: false }}>
      <BillsStack.Screen
        name="SalesBillView"
        component={SalesBillViewScreen}
        initialParams={{ billId: 'b-1043' }}
      />
      <BillsStack.Screen name="BillsList" component={BillsListScreen} />
      <BillsStack.Screen name="PartyLedger" component={PartyLedgerScreen} />
      <BillsStack.Screen name="ReceiptView" component={ReceiptViewScreen} />
    </BillsStack.Navigator>
  );
}

function UserLedgerStack() {
  return (
    <LedgerStack.Navigator screenOptions={{ headerShown: false }}>
      <LedgerStack.Screen
        name="PartyLedger"
        component={PartyLedgerScreen}
        initialParams={{ partyId: 'p-sgf' }}
      />
      <LedgerStack.Screen name="SalesBillView" component={SalesBillViewScreen} />
      <LedgerStack.Screen name="ReceiptView" component={ReceiptViewScreen} />
    </LedgerStack.Navigator>
  );
}

export function UserNavigator() {
  return (
    <Tab.Navigator
      tabBar={(props) => <CustomTabBar {...props} />}
      screenOptions={{ headerShown: false }}
    >
      <Tab.Screen name="Home" component={UserHomeStack} />
      <Tab.Screen name="Bills" component={UserBillsStack} />
      <Tab.Screen name="Ledger" component={UserLedgerStack} />
      <Tab.Screen name="Stock" component={StockPricesScreen} />
      <Tab.Screen name="Dispatch" component={DispatchTrackingScreen} />
    </Tab.Navigator>
  );
}
