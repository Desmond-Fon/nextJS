import React from 'react'
import TopNav from './components/TopNav';
import { SectionCards } from './components/Cards';
import { ChartAreaInteractive } from './components/Chart';
import { TableDemo } from './components/Table';

function Dashboard() {
  return (
    <div className="flex flex-col gap-5 min-h-[120vh]">
      <div className="sticky top-0 z-10">
        <TopNav title="Dashboard" />
      </div>
      <div className="flex flex-col gap-10 px-4 lg:px-6 overflow-y-auto">
        <SectionCards />
        <ChartAreaInteractive />
        <TableDemo />
      </div>
    </div>
  );
}

export default Dashboard