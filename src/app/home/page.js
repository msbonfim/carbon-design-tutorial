'use client';

import Image from 'next/image';
import {
  Breadcrumb,
  BreadcrumbItem,
  Button,
  Tabs,
  Tab,
  TabList,
  TabPanels,
  TabPanel,
  Grid,
  Column,
} from '@carbon/react';

export default function LandingPage() {
  return (
    <div className="landing-page">

      {/* Banner */}
      <Grid>
        <Column lg={16} md={8} sm={4} className="landing-page__banner">
          <Breadcrumb noTrailingSlash>
            <BreadcrumbItem>
              <a href="/">Getting started</a>
            </BreadcrumbItem>
          </Breadcrumb>

          <h1 className="landing-page__heading">Design &amp; build with Carbon</h1>
        </Column>
      </Grid>

      {/* Tabs */}
      <Grid>
        <Column lg={16} md={8} sm={4} className="landing-page__r2">
          <Tabs defaultSelectedIndex={0}>
            
            <TabList className="tabs-group">
              <Tab>About</Tab>
              <Tab>Design</Tab>
              <Tab>Develop</Tab>
            </TabList>

            <TabPanels>

              {/* TAB 1 */}
              <TabPanel>
                <Grid className="tabs-group-content">
                  <Column md={4} lg={7} sm={4} className="landing-page__tab-content">
                    <h3 className="landing-page__subheading">What is Carbon?</h3>
                    <p className="landing-page__p">
                      Carbon is IBM’s open-source design system for digital products
                      and experiences...
                    </p>
                    <Button>Learn more</Button>
                  </Column>

                  <Column md={4} lg={{ span: 8, offset: 7 }} sm={4}>
                    <Image
                      className="landing-page__illo"
                      src="/tab-illo.png"
                      alt="Carbon illustration"
                      width={604}
                      height={498}
                    />
                  </Column>
                </Grid>
              </TabPanel>

              {/* TAB 2 */}
              <TabPanel>
                <Grid className="tabs-group-content">
                  <Column lg={16} md={8} sm={4} className="landing-page__tab-content">
                    <p className="landing-page__p">
                      Rapidly build beautiful and accessible experiences...
                    </p>
                  </Column>
                </Grid>
              </TabPanel>

              {/* TAB 3 */}
              <TabPanel>
                <Grid className="tabs-group-content">
                  <Column lg={16} md={8} sm={4} className="landing-page__tab-content">
                    <p className="landing-page__p">
                      Carbon provides styles and components for React, Angular, Vue...
                    </p>
                  </Column>
                </Grid>
              </TabPanel>

            </TabPanels>
          </Tabs>
        </Column>
      </Grid>

      {/* PRINCIPLES */}
      <Grid className="landing-page__r3">
        <Column lg={4} md={2} sm={4}>
          <h3 className="landing-page__label">The Principles</h3>
        </Column>
        <Column lg={{ start: 5, span: 3 }} md={{ start: 3, span: 6 }} sm={4} className="landing-page__title">
          Carbon is Open
        </Column>
        <Column lg={{ start: 9, span: 3 }} md={{ start: 3, span: 6 }} sm={4} className="landing-page__title">
          Carbon is Modular
        </Column>
        <Column lg={{ start: 13, span: 3 }} md={{ start: 3, span: 6 }} sm={4} className="landing-page__title">
          Carbon is Consistent
        </Column>
      </Grid>

    </div>
  );
}
