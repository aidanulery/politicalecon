/* Lessons, summaries, memory hooks and quizzes, by topic. **text** = key sentence to copy into notes. */
const TOPICS=[
{id:"us08",name:"US 2008",full:"The US and the 2008 financial crisis",c:"#2a5bd7",w:"Rescue",yr:2008,
 line:"A private debt crisis. Washington saved the banks fast and stimulated the economy partly, then turned to cutting deficits."},
{id:"eu08",name:"EU 2008",full:"The EU and the 2008 crisis (the euro crisis, 2010–12)",c:"#c0392b",w:"Austerity",yr:2011,
 line:"A banking crisis became a crisis of the euro. Troika austerity caused a second recession until Draghi's 'whatever it takes'."},
{id:"us20",name:"US 2020",full:"The US and the 2020 pandemic recession",c:"#1d7a46",w:"Go big",yr:2020,
 line:"An external shock. Trillions in direct aid gave the fastest recovery on record, then inflation of about 9%."},
{id:"eu20",name:"EU 2020",full:"The EU and the 2020 pandemic recession",c:"#7b3fa0",w:"Solidarity",yr:2020.6,
 line:"Short-time work held unemployment down, the ECB acted fast, and the EU borrowed jointly through NextGenerationEU."},
{id:"eu",name:"EU basics",full:"EU basics: institutions, rules and money",c:"#21808a",w:"Basics",
 line:"EEC → EU → euro. The 2/3/60 rules, why euro countries can't print money, and where the EU budget comes from."},
{id:"terms",name:"Key terms",full:"Key terms to define",c:"#a87905",w:"Terms",
 line:"Countercyclical, overheating, QE, moral hazard and more: 48 terms with examples from the four cases."},
{id:"lens",name:"Ideologies",full:"Ideologies: the goals and philosophies behind each policy",c:"#4a4e69",w:"Ideas",
 line:"Keynesian, neoliberal, ordoliberal, MMT, Marxist, Polanyi, Varieties of Capitalism, and how to use them in an answer."}
];

const LESSONS={
us08:[
{h:"The big picture",p:[
"In 2008 the US suffered its worst financial crisis since the Great Depression. It began in the **housing market and the banks, so it was a crisis of private debt, not of government debt**. That makes it the opposite of the 2020 crisis, which came from outside the economy.",
"The response had three phases. First, **the Federal Reserve and the Treasury rescued the financial system quickly and on a huge scale** (zero interest rates, QE, TARP). Second, **Congress passed a stimulus (ARRA, about $787bn) that most economists now judge too small**. Third, **from 2010–11 politics turned to cutting deficits**, which slowed the recovery.",
"The result: **the banks recovered fast, but jobs and wages recovered slowly, and inequality kept rising**. For the exam, the story is: a successful rescue of Wall Street, a half-hearted rescue of Main Street."],
q:["In one sentence, what kind of crisis was 2008, and why does that matter for comparing it with 2020?","It was a private debt and financial crisis born inside the economy (housing and banks), while 2020 was an external shock. So in 2008 the first priority was saving the financial system; in 2020 it was replacing lost income."]},
{h:"Where the crisis came from",p:[
"**A housing bubble was fed by cheap credit and loose lending.** After 2001 interest rates were low, and lenders gave subprime and adjustable-rate mortgages to borrowers who couldn't repay once rates reset.",
"**Securitization spread the risk everywhere and hid where it was.** Mortgages were bundled into mortgage-backed securities (MBS) and CDOs, rated AAA, and sold around the world, including to European banks.",
"**Deregulation and leverage made the system fragile.** The Gramm-Leach-Bliley Act (1999) repealed parts of Glass-Steagall, the CFMA (2000) left derivatives like credit default swaps unregulated, and investment banks borrowed 30 times their capital. In this **shadow banking system** there was no deposit insurance and no regulator watching.",
"When house prices fell from 2006, the losses spread. Bear Stearns had to be rescued in March 2008, Fannie Mae and Freddie Mac were taken over by the government, and **Lehman Brothers went bankrupt on 15 September 2008**. Credit markets froze. Economists call this a **Minsky moment**: years of stability encouraged ever-riskier borrowing until it collapsed.",
"Critical and heterodox scholars add a deeper cause: **decades of flat real wages and rising inequality pushed households to borrow** to keep up their consumption (see the Pew wage chart)."],
q:["Name three causes of the 2008 crisis and explain how they connect.","Cheap credit and subprime lending inflated a housing bubble; securitization spread the bad loans through the global system and hid the risk; deregulation and high leverage meant small losses wiped out banks' capital. When prices fell, Lehman failed and credit froze."]},
{h:"The rescue: the Fed and the Treasury",p:[
"**The Fed acted as lender of last resort.** It cut interest rates to almost zero (0–0.25%) by December 2008, lent to banks and non-banks through emergency facilities, and gave dollars to foreign central banks through swap lines.",
"When rates hit zero, **the Fed turned to quantitative easing (QE): creating money to buy bonds and mortgage securities**. QE1, QE2 and QE3 (2008–14) took its balance sheet from about $0.9 trillion to about $4.5 trillion.",
"**TARP (October 2008) authorized $700bn to rescue the financial system.** It was used to put capital into banks, save AIG, and bail out GM and Chrysler. **In 2009 the stress tests checked whether the big banks had enough capital**, which restored confidence. Most TARP money was later repaid.",
"Ben Bernanke, a scholar of the Great Depression, was applying a lesson from Friedman and Schwartz: **in a panic, don't let the banking system and the money supply collapse**."],
q:["Why did the Fed need QE in 2008, and what did it do?","Interest rates were already at zero, so it couldn't cut further (the zero lower bound). QE created money to buy long-term bonds and mortgage securities, pushing long-term rates down and supporting asset prices."]},
{h:"Stimulus and the turn to austerity",p:[
"**The American Recovery and Reinvestment Act (Feb 2009) was about $787bn** (about $831bn in later estimates): tax cuts, aid to states, infrastructure, and extended unemployment benefits. This is **countercyclical fiscal policy**.",
"**Many economists argued it was too small.** Christina Romer, chair of Obama's Council of Economic Advisers, estimated about $1.2 trillion was needed, but the size was limited by the Senate votes the bill could get. The economy's output gap was larger than the stimulus.",
"**Homeowners got much less help than banks.** The HAMP mortgage program reached far fewer people than promised, and about 10 million households went through foreclosure.",
"**From 2010–11 the debate turned to deficits.** After the Tea Party wave, the 2011 debt-ceiling standoff produced the Budget Control Act and spending caps, and **sequestration in 2013 cut spending while unemployment was still high**. Keynesians call this premature austerity."],
q:["Give two reasons critics say the US response to 2008 helped Wall Street more than Main Street.","Banks got fast, large support (TARP, Fed facilities, QE) while homeowners got little (HAMP fell short); and the fiscal stimulus was too small and was followed by austerity, so jobs and wages recovered slowly."]},
{h:"Reform, and what was not done",p:[
"**Dodd-Frank (2010) was the main reform**: it created the Consumer Financial Protection Bureau (CFPB), the Volcker rule against banks trading on their own account, a council to watch systemic risk (FSOC), higher capital requirements, and annual stress tests.",
"The exam asks about **policies not adopted**. Know these: **a larger stimulus; big write-downs of mortgage principal; nationalizing or breaking up the big banks, or restoring Glass-Steagall; criminal prosecutions of executives; and a New Deal–style public jobs program.**",
"Why not? **Political constraints** (Senate votes, deficit worries), **ideology** (faith in markets and fear of moral hazard), and **the influence of the financial sector** (the 'Treasury–Wall Street' view). After the rescue, **too-big-to-fail banks ended up bigger than before**."],
q:["Pick one policy that was NOT adopted in 2008–10 and give the argument for and against it.","Example: breaking up the big banks. For: ends too-big-to-fail and moral hazard. Against: could destabilize the system during a crisis and reduce efficiency; the administration preferred capital rules and stress tests."]},
{h:"The debate and the ideologies",p:[
"**Supporters** say the rescue prevented a second Great Depression: the banks survived, TARP was mostly repaid, and **the stimulus saved millions of jobs because fiscal multipliers are large at the zero lower bound**.",
"**Critics from the right** said bailouts created **moral hazard**, deficits would crowd out private investment, and **QE would cause inflation**. The inflation never came: it stayed below 2% for most of the 2010s.",
"**Critics from the left** (Krugman, Stiglitz) said **the stimulus was too small and austerity came too early, so workers suffered a lost decade**, while **bailouts 'socialized losses and privatized gains'** and QE inflated the assets of the rich.",
"In ideological terms, **the response was Keynesian in the emergency, monetarist in its trust in the Fed, and neoliberal in its limits**: the system was saved, not restructured. A Marxist reading sees the state protecting capital; **Minsky explains the origin**; **Polanyi's double movement explains the backlash** (the Tea Party and Occupy)."],
q:["How would a Keynesian and a neoliberal disagree about ARRA?","A Keynesian says demand collapsed and at the zero lower bound the multiplier is large, so a bigger stimulus was needed. A neoliberal says deficits crowd out private investment and create debt and moral hazard, and the economy should be left to adjust."]},
{h:"Effects, short and long term, with the charts",p:[
"**Short term: unemployment peaked at 10% in October 2009**; about 8.7 million jobs were lost. The recession officially ended in June 2009, but **jobs only returned to pre-crisis levels in 2014**.",
"**Long term: a long but slow expansion with low inflation**. The left side of the inflation chart shows inflation around 2% in 2017–19, so the QE inflation scare was wrong.",
"**Inequality chart (Krugman): the top 1% share dipped in 2009, then climbed to new highs by 2018**, because the recovery in asset prices helped people who own stocks and homes. **Pew wage chart: real wages were nearly flat for decades**; the small rise in 2008–09 is a **composition effect** (low-wage workers lost jobs first).",
"**The political legacy: the Tea Party, Occupy, and the populism of 2016.** **The policy legacy: 'go big' in 2020**, because doing too little in 2009 was seen as the bigger mistake."],
q:["How does the top 1% income chart support the left critique of the 2008 response?","The top share fell briefly in 2009 but rose to new records by 2018. Policy rescued banks and asset prices (QE) more than wages or homeowners, so the gains of the recovery went disproportionately to the top."]}
],
eu08:[
{h:"The big picture",p:[
"Europe imported the 2008 shock through its banks, but **the real story is how it turned into a crisis of the euro in 2010–12**. The euro area had **one currency and one central bank but no common budget and no lender of last resort for governments**.",
"**Germany and the institutions read it as a story of fiscal sin and imposed austerity.** The result was a **second recession (2011–13), unemployment of about 12%**, and a social and political crisis in southern Europe.",
"**It ended only when Mario Draghi promised in July 2012 that the ECB would do 'whatever it takes' to save the euro.**"],
q:["Why is the EU 2008 case really about 2010–12?","Because the banking shock of 2008–09 turned into a sovereign debt crisis in the eurozone from late 2009, due to the euro's design flaws. Most of the important policy choices (bailouts, austerity, Draghi) came in 2010–12."]},
{h:"Where the crisis came from",p:[
"**European banks had bought US mortgage securities and were even more leveraged than US banks.** Governments had to rescue them in 2008–09; Ireland guaranteed all its banks' debts, which later bankrupted the state.",
"**The euro's design flaws were the deeper cause: monetary union without fiscal union, no common deposit insurance, and no lender of last resort for governments.** In the language of optimum currency areas (Mundell), the euro lacked fiscal transfers and labor mobility.",
"**Core–periphery imbalances built up.** After 1999, capital flowed from Germany and the north to Spain, Ireland, Greece and Portugal, fueling housing and consumption booms. The periphery lost competitiveness and ran large current-account deficits.",
"**In late 2009 Greece revealed its deficit was far larger than reported** (around 15% of GDP). **Contagion** spread through bond spreads to Ireland, Portugal, Spain, Italy and Cyprus. **The doom loop: banks held their own government's bonds, so weak banks and weak states dragged each other down.**"],
q:["Explain the 'doom loop' in two sentences.","Banks hold large amounts of their own government's bonds, so when the government's debt looks risky, the banks weaken. When the government then bails out the banks, its own debt rises, which weakens the banks further."]},
{h:"The first response: rescue, then austerity",p:[
"**In 2008–09 Europe's response was actually Keynesian**: national bank rescues, the European Economic Recovery Plan (about €200bn, 1.5% of GDP), and German Kurzarbeit (short-time work) and car scrappage subsidies.",
"**From 2010 the line flipped to austerity.** **The Troika (European Commission, ECB and IMF) lent to Greece (2010), Ireland (2010) and Portugal (2011), on condition of spending cuts, tax rises and structural reforms.** Greece needed further programs in 2012, with private creditors taking losses, and in 2015.",
"**The ECB raised interest rates twice in 2011 (April and July)** despite the crisis, a move now widely seen as a mistake. **The EU tightened fiscal rules**: the Six-Pack (2011), the Fiscal Compact (2012) with balanced-budget rules, and the Two-Pack.",
"Bailout funds were built step by step: **the temporary EFSF (2010), then the permanent European Stability Mechanism, ESM (2012)**."],
q:["What were the Troika's conditions, and what do critics say they did to Greece?","Loans came with austerity (spending cuts, tax rises, pension cuts) and structural reforms (labor market, privatization). Critics say austerity in a slump shrank the economy so much that Greece lost about a quarter of its GDP and debt ratios rose anyway."]},
{h:"Draghi: whatever it takes",p:[
"Mario Draghi became ECB president in November 2011. He cut rates and gave banks cheap three-year loans (LTROs).",
"**On 26 July 2012 he said the ECB would do 'whatever it takes' to preserve the euro, and backed it with the OMT program** (unlimited bond purchases for countries in an ESM program). **OMT was never used, but spreads collapsed**: markets believed the ECB was finally acting as lender of last resort.",
"Afterward came **banking union (single supervision by the ECB from 2014), negative interest rates (2014) and finally QE in 2015**, six years after the Fed started QE."],
q:["Why did a speech end the panic when years of bailouts hadn't?","Because the core problem was that euro governments had no lender of last resort; markets could bet on default. Draghi's promise, backed by OMT, removed that possibility, so investors stopped attacking the bonds and spreads collapsed without the ECB having to spend anything."]},
{h:"What was not done, and the debate",p:[
"**Not adopted: Eurobonds (shared debt), a fiscal union with transfers, early debt restructuring for Greece, and earlier ECB QE.** **Devaluation was impossible inside the euro**, so countries had to cut wages and prices instead: **internal devaluation**.",
"**The case for austerity (ordoliberal and German view):** the rules were broken, so the cure is discipline; **the no-bailout clause (Article 125) prevents moral hazard between states**. Alesina's 'expansionary austerity' said cuts would restore confidence; **Reinhart and Rogoff said debt above 90% of GDP hurts growth**.",
"**The case against (Keynesian):** austerity in a slump is self-defeating (paradox of thrift). **The IMF itself found in 2013 (Blanchard and Leigh) that it had underestimated fiscal multipliers**, and **Reinhart and Rogoff's result had a spreadsheet error** (Herndon, Ash and Pollin, 2013).",
"**The democratic objection:** unelected technocrats set national budgets. **Greek voters rejected austerity in the 2015 referendum, and it made no difference.** MMT and De Grauwe add that euro members borrow in a currency they can't issue, like foreign-currency debt."],
q:["Give the strongest argument for and against euro-crisis austerity.","For: with no fiscal union, countries that broke the rules must restore credibility; bailouts without conditions create moral hazard. Against: cutting spending in a deep slump shrinks GDP, raising debt ratios; the IMF admitted multipliers were underestimated."]},
{h:"Effects, short and long term, with the charts",p:[
"**GDP chart: a double dip.** Euro-area output fell in 2009, recovered, then **fell again in 2011–13**. **The 2008 peak was regained only around 2015**, years after the US.",
"**Unemployment chart: up from about 7.3% (2008) to a peak of about 12% in 2013**, and not back to pre-crisis levels until about 2018. **Youth unemployment exceeded 50% in Greece and Spain.** Greece lost about a quarter of its GDP.",
"**Long term: political fragmentation** (Syriza, Podemos, Five Star, AfD) and north–south distrust. **The ECB became the de facto lender of last resort**, and **the lessons of 2010–12 shaped the very different response in 2020**."],
q:["Use both EU charts in two sentences about the euro crisis.","The GDP chart shows a second dip in 2011–13 and no return to the 2008 peak until about 2015, and the unemployment chart shows a peak of about 12% in 2013, after Draghi's pledge. Together they show austerity prolonged the slump."]}
],
us20:[
{h:"The big picture",p:[
"**2020 was an external shock, not a financial crisis**: governments shut down activity to stop a pandemic. **No bubble burst; supply and demand both stopped suddenly.**",
"**Having learned from 2008, both parties went big and fast.** Congress passed about $5 trillion of relief in a year (CARES, the December 2020 package and the ARP), and **the Fed cut to zero and launched unlimited QE within days**.",
"**The result: the fastest jobs recovery on record, then the highest inflation in 40 years (9.1% in June 2022).** The exam debate is how much the stimulus caused that inflation."],
q:["What lesson from 2008 shaped the 2020 response?","That doing too little was costly: the small 2009 stimulus and early austerity caused a slow, unequal recovery. So in 2020 policymakers chose to risk doing too much."]},
{h:"Where the crisis came from",p:[
"**A public-health shutdown caused a sudden stop in both supply and demand.** Restaurants, travel and services closed overnight.",
"**In March 2020 financial markets panicked**: even US Treasury bonds were sold in a 'dash for cash'.",
"**Unemployment jumped from 3.5% to 14.7% in April 2020**, mostly among low-wage service workers. **The US safety net is thin and tied to jobs** (health insurance, low unemployment benefits), so job loss hit households hard."],
q:["Why didn't the US 2020 crisis need a bank bailout like 2008?","The banks weren't the cause: they were better capitalized after Dodd-Frank, and the shock came from outside the economy. The problem was lost income for households and businesses, plus a brief market panic the Fed calmed."]},
{h:"The response: Fed and Congress",p:[
"**The Fed cut rates to zero (15 March 2020), launched unlimited QE, and for the first time bought corporate bonds**, plus Main Street lending and swap lines. In August 2020 it adopted **average inflation targeting, allowing inflation to run above 2% for a while**.",
"**CARES Act (March 2020, about $2.2 trillion): $1,200 checks, an extra $600 a week in unemployment benefits, and the Paycheck Protection Program (PPP) of forgivable loans to businesses.** **A second package (December 2020, about $900bn)** extended relief.",
"**The American Rescue Plan (March 2021, about $1.9 trillion): $1,400 checks, an expanded Child Tax Credit paid monthly, and aid to states.** Plus an eviction moratorium and a pause on student-loan payments.",
"**From 2021–22 came industrial policy**: the infrastructure law, CHIPS and the Inflation Reduction Act ('modern supply-side economics'). **Then the Fed raised rates fast, from near zero to 5.25–5.5% (2022–23).**"],
q:["Name the three big relief laws of 2020–21 with their approximate sizes.","CARES Act, March 2020, about $2.2 trillion; December 2020 package, about $900bn; American Rescue Plan, March 2021, about $1.9 trillion."]},
{h:"What was not done",p:[
"**The US did not use European-style job retention (wage subsidies).** It used unemployment benefits and PPP instead, so **layoffs were huge but reversed quickly**.",
"**The expanded Child Tax Credit was not made permanent**: it expired after 2021 when Build Back Better stalled, and **child poverty went back up**.",
"Also not adopted: **universal health coverage, a permanent basic income, price controls or windfall taxes when inflation hit, and earlier tightening by the Fed**, which called inflation **'transitory'** through 2021."],
q:["How did the US approach to protecting workers differ from Europe's in 2020?","The US let workers be laid off and replaced their income with enhanced unemployment benefits and checks (and PPP for firms). Europe paid firms to keep workers on reduced hours (short-time work), so the link between worker and job was never broken."]},
{h:"The debate: did stimulus cause the inflation?",p:[
"**The overheating argument (Larry Summers, Jason Furman, February 2021): the ARP was about three times the output gap and risked inflation 'not seen in a generation'.** Inflation did reach about 9%. **Estimates say the ARP added somewhere between 1 and 4 percentage points to inflation.**",
"**The supply-side ('transitory') argument:** much of the inflation was **cost-push**, from supply chains, energy and Russia's invasion of Ukraine. **Europe had similar inflation (about 10.6%) with much less stimulus**, and US inflation fell quickly in 2023 without a recession.",
"**Supporters stress the gains: the fastest labor-market recovery on record, real wage gains for low-wage workers, and record-low child poverty in 2021.**",
"**Critics also point to higher debt (over 100% of GDP), fraud in PPP, and that much PPP money went to business owners.** From the left: **the support was temporary but the asset boom lasted**, so the top 1% gained most (Krugman chart)."],
q:["Explain the difference between demand-pull and cost-push inflation using 2021–22.","Demand-pull: stimulus checks and savings raised spending faster than the economy could produce (overheating). Cost-push: supply shocks (shipping bottlenecks, energy prices after Russia invaded Ukraine) raised costs. Most economists think both contributed."]},
{h:"Effects, short and long term, with the charts",p:[
"**Short term: GDP regained its pre-pandemic level by mid-2021, and unemployment fell below 4% by early 2022.**",
"**Inflation chart: near 0% in mid-2020, rising from spring 2021 to a peak of about 9% in mid-2022, then down to about 3% in 2023.** Note the rise again in 2025–26 to about 3–4%; check how your class explained it.",
"**Wage chart: real wages fell for many workers in 2021–22 as prices outran pay.** In 2020 average wages 'rose' because of the same **composition effect** as 2008: low-wage workers lost jobs first.",
"**Inequality chart: the top 1% share dropped to about 18.4% in 2020, then jumped to about 20.3% in 2021 and about 21% by 2025, the highest on the chart.** **Long term: higher debt and interest rates, and voter anger at inflation reshaped politics.**"],
q:["Use the inflation chart and the inequality chart together in an argument about US 2020.","The inflation chart shows the cost of going big (a peak near 9% in 2022), and the inequality chart shows who gained most: the top 1% share jumped to record highs from 2021. A critic could argue relief to households was temporary while asset gains for the rich lasted."]}
],
eu20:[
{h:"The big picture",p:[
"**The same external shock hit Europe, but this time Europe had learned from 2010–12.** **The ECB moved fast, the fiscal rules were suspended, and short-time work kept workers attached to their jobs.**",
"**The EU also crossed an old red line: NextGenerationEU, €750bn financed by joint EU borrowing.** Some called it a 'Hamiltonian moment'.",
"**The result: unemployment barely rose (to about 8.6%), but output fell harder than in the US and recovered more slowly.**"],
q:["What is the single biggest difference between the EU's 2010 and 2020 responses?","In 2010 it imposed austerity and refused shared debt; in 2020 it suspended the fiscal rules, the ECB backstopped governments immediately, and the EU borrowed jointly to give grants (NGEU)."]},
{h:"Where the crisis came from",p:[
"**A pandemic shutdown; Italy was the first Western country hit hard, in March 2020.**",
"**There was a real risk of a rerun of 2010**: southern economies depend on tourism and still had high debts. **On 12 March, Christine Lagarde said the ECB was 'not here to close spreads', and Italian bond spreads spiked.**"],
q:["Why was there a risk of a new euro crisis in March 2020?","Italy and other southern states were hit first and hardest and already had high debts, so markets could attack their bonds as in 2010–12. Lagarde's 'not here to close spreads' comment briefly made it worse."]},
{h:"The response: ECB, rules and short-time work",p:[
"**The ECB launched the Pandemic Emergency Purchase Programme (PEPP) on 18 March 2020: €750bn, later raised to €1,850bn.** Its purchases were flexible, so it could buy more bonds of countries under stress, plus cheap loans to banks (TLTROs).",
"**The EU activated the Stability and Growth Pact's 'general escape clause', suspending the 3% and 60% rules**, and relaxed state-aid limits.",
"**National short-time work schemes (Kurzarbeit, chômage partiel, cassa integrazione) paid firms to keep workers on reduced hours.** **SURE gave up to €100bn in EU loans to fund them.** There was also an ESM pandemic credit line (€240bn) and an EIB guarantee fund."],
q:["What is short-time work, and why does it matter for the unemployment chart?","The state pays part of wages so firms cut hours instead of laying workers off. That's why euro-area unemployment only rose from about 7.2% to 8.6% in 2020, while US unemployment hit 14.7%."]},
{h:"NextGenerationEU: borrowing together",p:[
"**In July 2020 EU leaders agreed NextGenerationEU: €750bn (in 2018 prices), split into €390bn in grants and €360bn in loans, financed by the Commission borrowing on markets on behalf of the EU.** Most of it goes through the Recovery and Resilience Facility, tied to green and digital goals and reform milestones.",
"**It started with a Franco-German proposal for €500bn in grants (May 2020).** **The 'Frugal Four' (Netherlands, Austria, Sweden, Denmark) wanted loans only** and pushed the grant share down.",
"**German finance minister Olaf Scholz called it a 'Hamiltonian moment'**, after Alexander Hamilton's 1790 federal assumption of US state debts. **But NGEU is officially one-off and temporary**, to be repaid from 2028."],
q:["Why is NGEU described as a turning point, and what are its limits?","It was the first large joint borrowing by the EU to fund grants, a step toward fiscal union that Germany had refused in 2010–12. Limits: it's officially temporary, tied to conditions, and it doesn't mutualize existing national debt."]},
{h:"What was not done, and the debate",p:[
"**Not adopted: permanent coronabonds or a permanent fiscal union; mutualizing existing debt; larger grants.** **No country used the ESM credit line**, because of the stigma left from Troika conditions.",
"**For the response: job retention avoided the scarring of 2010–13; NGEU showed solidarity and calmed markets; the institutions learned from their mistakes.**",
"**Against (frugal and ordoliberal view): moral hazard and a backdoor to a transfer union.** **Germany's Constitutional Court challenged ECB bond buying in a May 2020 ruling.** **From the left: too small and temporary, and the fiscal rules came back in 2024.** Critics also point to **slow disbursement of RRF money and a slower recovery than in the US**."],
q:["Give one ordoliberal objection to NGEU and one left critique.","Ordoliberal: joint borrowing creates moral hazard and a transfer union the treaties don't allow. Left: it's too small and temporary, and the return of fiscal rules in 2024 limits the recovery."]},
{h:"Effects, short and long term, with the charts",p:[
"**GDP chart: a deep V in 2020 (euro-area GDP fell about 6% for the year, deeper than the US)**, with the pre-pandemic level regained around late 2021, a far faster recovery than after 2008.",
"**Unemployment chart: only a small bump (about 7.2% to 8.6%), then record lows near 6.5% by 2022–23.** That's short-time work and SURE.",
"**Inflation: an energy shock after Russia invaded Ukraine pushed euro-area inflation to about 10.6% in October 2022, and the ECB raised rates from July 2022.**",
"**Long term: a precedent for joint EU debt**, now debated for defense and climate, and **reformed fiscal rules (2024) with more flexibility**."],
q:["How would you use the US inflation chart in an EU 2020 answer?","As a comparison: euro-area inflation peaked even higher (about 10.6%) with far less fiscal stimulus than the US, which suggests energy and supply shocks, not just spending, drove the 2022 inflation."]}
],
eu:[
{h:"From the EEC to the EU",p:[
"**1951: the European Coal and Steel Community** pooled coal and steel among six countries to make war between France and Germany impossible.",
"**1957: the Treaty of Rome created the European Economic Community (EEC), which began in 1958** (it was negotiated in 1956). **Six founders: France, West Germany, Italy, Belgium, the Netherlands and Luxembourg.** **The EEC was a customs union with a common external tariff and a goal of a common market** in goods, workers, services and capital, plus the Common Agricultural Policy (1962).",
"**1986: the Single European Act** completed the single market by 1992. **1993: the Maastricht Treaty took effect, creating the European Union** and setting the path to monetary union. **1999: the euro launched in 11 countries** (cash from 2002). **2009: the Lisbon Treaty.** **2020: Brexit.** **2026: Bulgaria became the 21st euro country.**"],
q:["Put these in order with dates: EU, EEC, euro, ECSC.","ECSC 1951; EEC 1957/58 (Treaty of Rome); EU 1993 (Maastricht); euro 1999 (cash 2002)."]},
{h:"Three circles: EU, eurozone, Schengen",p:[
"**The EU, the eurozone and Schengen are three different groups.** Don't mix them up on the exam.",
"**EU: 27 member states** sharing the single market, customs union, EU law and budget. **Eurozone: 21 countries that use the euro and share the ECB.** EU members outside it include **Denmark (legal opt-out), Sweden, Poland, Czechia, Hungary and Romania**.",
"**Schengen: 29 countries with no internal border checks.** It includes **non-EU Norway, Iceland, Switzerland and Liechtenstein**, and excludes **EU members Ireland (opt-out) and Cyprus**."],
q:["Name a country in the EU but not the eurozone, and one in Schengen but not the EU.","EU but not euro: Poland (or Sweden, Denmark, Czechia, Hungary, Romania). Schengen but not EU: Norway (or Switzerland, Iceland, Liechtenstein)."]},
{h:"The 2 / 3 / 60 rules",p:[
"**3%: a government's budget deficit should be no more than 3% of GDP.** **60%: government debt should be no more than 60% of GDP.** These are Maastricht criteria, **enforced after joining by the Stability and Growth Pact (1997)**; breaking them triggers the excessive deficit procedure.",
"**2%: the ECB's inflation target, its single mandate of price stability** (symmetric 2% since 2021). Some classes use '2' for other convergence tests, such as two years in the exchange-rate mechanism ERM II, so check what your professor meant.",
"**The rules were tightened in 2011–13 (Six-Pack, Fiscal Compact), suspended in 2020 (general escape clause), and reformed in 2024.** That arc is a quick way to show the change between the two crises."],
q:["How did the treatment of the 3% and 60% rules differ between the two crises?","In the euro crisis they were enforced and tightened (Six-Pack, Fiscal Compact), driving austerity. In 2020 they were suspended with the general escape clause, allowing big deficits, then reformed in 2024."]},
{h:"Why euro countries can't print money",p:[
"**The 21 euro countries gave up their own currencies and central banks to the ECB.** **EU members outside the euro still issue their own money.**",
"A country with its own currency (US, UK, Japan) **can always pay debt in its own currency and can devalue** to regain competitiveness. **A euro country can do neither: it borrows in a currency it can't create, almost like foreign-currency debt** (Paul De Grauwe's point).",
"**That's why markets could panic about Greece, Spain and Italy in 2010–12 but not about the US or UK with similar debts.** **US states also can't print money, but the US has a fiscal union**: federal taxes, Social Security, Medicaid and unemployment insurance move money automatically to struggling states. **The EU has almost none of that**, the gap SURE and NGEU partly filled."],
q:["Why can't Italy do what the US did in 2008–09?","Italy can't set its own interest rates, print money to back its debt, or devalue, because it uses the euro, and there's no large EU budget to send it transfers. The US has its own central bank and a federal fiscal union."]},
{h:"Where EU money comes from, and who decides",p:[
"**Most EU revenue comes from national contributions based on gross national income (GNI, about 65% in 2025), not from VAT.** **VAT-based contributions are about 16%, customs duties about 14%, and a plastics levy about 5%.**",
"**The EU budget is tiny: about 1% of EU gross national income**, compared with a US federal budget of more than a fifth of GDP. **It must balance every year, and before NGEU it couldn't borrow to fund its budget.** **That lack of central fiscal capacity is why the adjustment in 2010–12 fell on individual countries.**",
"**Who decides:** the **European Commission** proposes laws and enforces rules (and borrowed for NGEU); the **Council of the EU** is national ministers (the Eurogroup for euro finance ministers); the **European Council** is heads of government (it agreed NGEU); the **European Parliament** is directly elected; the **ECB** is independent with a **price-stability-only mandate, unlike the Fed's dual mandate** of jobs and prices."],
q:["Correct this note: 'The EU gets its money from VAT.'","VAT is only part of it (about 16%). The largest source is GNI-based national contributions (about 65%), plus customs duties (about 14%) and a plastics levy. And the whole budget is only about 1% of EU GNI."]}
],
lens:[
{h:"How to use ideologies on the exam",p:[
"The prompt asks you to **explain the goals and philosophies of the policies with reference to the ideologies from the course**. The easy formula: **for each policy, name the school that supports it, its goal, and the school that objects and why.**",
"Example: **TARP: Keynesian and pragmatic goal = prevent collapse of demand and credit; neoliberal objection = moral hazard; Marxist objection = socializing losses.** Do that for two or three policies per answer.",
"**Swap in your professor's labels and authors where they differ from these.**"],
q:["Write a one-line ideological analysis of NGEU.","Keynesian goal: stabilize demand and protect hard-hit countries with EU-level spending. Ordoliberal objection: moral hazard and a transfer union; that's why it was made temporary and conditional."]},
{h:"Keynesian vs. market liberal",p:[
"**Keynesians (Keynes; Krugman, Stiglitz, Summers on 2008): recessions are shortfalls in demand.** **In a slump, especially at the zero lower bound, governments should spend (countercyclical policy)**, because private spending won't recover on its own: **the paradox of thrift**.",
"**Monetarists and neoliberals (Friedman, Hayek): markets self-correct; the state's job is sound money and stable rules.** **Bailouts create moral hazard, deficits crowd out private investment, and printing money risks inflation.** Friedman did accept that the central bank must stop the money supply collapsing in a panic.",
"**Score:** the Keynesians were right about 2008–15 (no inflation, austerity hurt). **The inflation hawks were partly right about 2021–22.**"],
q:["Which school won the 2008 debate and which partly won the 2021 debate?","Keynesians largely won 2008–15: stimulus worked, austerity hurt and QE didn't cause inflation. The inflation hawks partly won 2021–22: the ARP's size contributed to high inflation, though supply shocks mattered too."]},
{h:"Ordoliberalism and expansionary austerity",p:[
"**Ordoliberalism (Freiburg School; Germany's Schäuble and the Bundesbank): a strong state sets and enforces market rules, and stability comes from rule-following and fiscal discipline.** It rejects a transfer union and fears moral hazard between states.",
"**It shaped the euro's rules (no-bailout clause, the 3% and 60% limits), the Troika conditions and the Fiscal Compact**, and it **limited NGEU** to temporary and conditional.",
"**Expansionary austerity (Alesina and Ardagna): cutting deficits can raise growth by boosting confidence.** **Reinhart and Rogoff: debt above 90% of GDP harms growth.** Both were used for austerity in 2010–12; **both were undercut by the IMF multiplier study and the Reinhart–Rogoff spreadsheet error.**"],
q:["How is ordoliberalism different from laissez-faire?","Laissez-faire wants minimal state involvement. Ordoliberalism wants a strong state that sets and enforces the rules of the market (competition, sound money, balanced budgets) so markets can work."]},
{h:"Critical and institutional lenses",p:[
"**Minsky: stability breeds instability**: long calm periods encourage ever-riskier borrowing, until a 'Minsky moment'. **Best for explaining the origin of 2008.**",
"**MMT and post-Keynesians (Kelton, Blyth): a country that issues its own currency can't run out of money; the real limit is inflation.** **Euro members lost that power**, which explains the euro crisis. **Critics point to 2022 inflation.**",
"**Marxist and critical political economy (Harvey, Streeck, Tooze): crises are part of how capitalism works, and the state protects capital**: bank bailouts, QE inflating assets, and the rising top 1% share.",
"**Polanyi's double movement: when markets disrupt society, society pushes back**, sometimes through populism (Tea Party, Occupy, anti-austerity parties). **Varieties of Capitalism (Hall and Soskice): liberal market economies like the US adjust through layoffs; coordinated market economies like Germany keep workers attached to firms**, which explains 14.7% vs 8.6% unemployment in 2020."],
q:["Which lens best explains the difference between US and EU unemployment in 2020?","Varieties of Capitalism: the US, a liberal market economy, adjusted through layoffs and unemployment benefits; coordinated economies like Germany used short-time work to keep workers in their jobs."]}
]
};

const SUMS={
us08:[
["Origin","**A housing bubble, subprime lending, securitization (MBS/CDOs), deregulation and leverage.** Lehman's bankruptcy on **15 Sept 2008** froze credit. Deeper roots: **flat wages and rising inequality** pushed households into debt."],
["Fed response","**Rates to 0–0.25% (Dec 2008), lender of last resort, and QE1–3**, growing the Fed's balance sheet from about $0.9T to $4.5T."],
["TARP","**$700bn (Oct 2008)** for bank capital, AIG and the auto bailout. **Stress tests (2009)** restored confidence. Mostly repaid."],
["Stimulus","**ARRA, about $787bn (Feb 2009): tax cuts, aid to states, infrastructure.** Romer estimated about $1.2T was needed, so **widely judged too small**."],
["Austerity turn","**2011 debt ceiling → Budget Control Act → 2013 sequestration**: cuts while unemployment was still high."],
["Reform","**Dodd-Frank (2010): CFPB, Volcker rule, FSOC, capital rules, stress tests.**"],
["Not adopted","**Bigger stimulus, mortgage principal write-downs, breaking up the banks or restoring Glass-Steagall, prosecutions, public jobs.**"],
["The debate","For: **prevented a second Depression**. Against: **moral hazard** (right), **too small, 'socialize losses, privatize gains'** (left). **The QE inflation scare never came true.**"],
["Ideology","**Keynesian in the emergency, monetarist in its trust in the Fed, neoliberal in its limits.** Minsky explains the origin; Polanyi explains the backlash."],
["Effects","**Unemployment peaked at 10% (Oct 2009); jobs recovered only by 2014.** **The top 1% share rose to new highs by 2018**; real wages flat; **Tea Party and Occupy**; lesson for 2020: **go big**."]],
eu08:[
["Origin","**European banks held US mortgage assets; the euro had no fiscal union and no lender of last resort; core–periphery imbalances.** Greece revealed a huge deficit (late 2009), then **contagion and the doom loop**."],
["First response (2008–09)","**Keynesian at first: bank rescues, the €200bn recovery plan, German Kurzarbeit.**"],
["Troika bailouts","**Commission, ECB and IMF lent to Greece, Ireland, Portugal (and Cyprus) on condition of austerity and reforms.**"],
["ECB mistakes","**Raised rates twice in 2011**; **QE only in 2015**, six years after the Fed."],
["Rules","**Six-Pack (2011), Fiscal Compact (2012), Two-Pack**: tighter limits. **EFSF (2010) → ESM (2012).**"],
["Draghi","**'Whatever it takes' (26 July 2012) + OMT: never used, but spreads collapsed.** Then **banking union (2014)** and **QE (2015)**."],
["Not adopted","**Eurobonds, fiscal union, early Greek debt relief, earlier QE.** **No devaluation possible → internal devaluation.**"],
["The debate","For austerity: **rules and moral hazard (ordoliberal), expansionary austerity, Reinhart–Rogoff 90%**. Against: **paradox of thrift, IMF multiplier study, the spreadsheet error, the democratic deficit (2015 Greek referendum)**."],
["Ideology","**Ordoliberalism dominated**, plus neoliberal market discipline. Keynesians and MMT led the critique. **Polanyi** explains the populist backlash."],
["Effects","**Double-dip recession (2011–13); unemployment peak about 12% (2013); GDP regained its 2008 peak only about 2015.** Greece lost about 25% of GDP; **youth unemployment above 50%** in Greece and Spain; populism; **the ECB became lender of last resort**."]],
us20:[
["Origin","**An external pandemic shock: a sudden stop in supply and demand**, plus a March 2020 market panic. **Unemployment went from 3.5% to 14.7% (April 2020).**"],
["Fed","**Zero rates (15 Mar 2020), unlimited QE, corporate bond purchases, swap lines.** **Average inflation targeting (Aug 2020).**"],
["CARES Act","**About $2.2T (Mar 2020): $1,200 checks, +$600 a week in unemployment benefits, PPP loans.**"],
["Dec 2020 + ARP","**About $900bn (Dec 2020); ARP about $1.9T (Mar 2021): $1,400 checks, an expanded monthly Child Tax Credit, aid to states.**"],
["Then","**Industrial policy (infrastructure law, CHIPS, IRA). The Fed raised rates to 5.25–5.5% in 2022–23.**"],
["Not adopted","**Job retention (wage subsidies), a permanent CTC, universal coverage or basic income, price controls, early Fed tightening ('transitory').**"],
["The debate","**Summers and Furman: too big, overheating → inflation.** The ARP added **1–4 points**. Defenders: **supply shocks, Europe's inflation was similar, fastest recovery, record-low child poverty (2021)**."],
["Ideology","**A Keynesian revival ('run it hot')**, with MMT ideas; **the monetarist critique came back** with inflation; **a move from neoliberal faith in markets toward industrial policy**."],
["Effects (short)","**GDP regained its pre-pandemic level by mid-2021; unemployment below 4% by early 2022; inflation peaked at 9.1% (June 2022).**"],
["Effects (long)","**The top 1% share hit records from 2021 (asset boom); real wages fell in 2021–22; debt over 100% of GDP; voter anger at inflation.**"]],
eu20:[
["Origin","**The same pandemic shock; Italy hit first.** **Lagarde's 'not here to close spreads' (12 Mar 2020) briefly spiked Italian spreads.**"],
["ECB","**PEPP (18 Mar 2020): €750bn → €1,850bn, with flexible purchases**; cheap TLTRO loans to banks."],
["Rules","**The Stability and Growth Pact's general escape clause suspended the 3% and 60% limits**; state-aid rules relaxed."],
["Jobs","**Short-time work (Kurzarbeit etc.) + SURE: up to €100bn in EU loans.**"],
["NGEU","**€750bn (2018 prices): €390bn grants + €360bn loans, funded by joint EU borrowing.** **Agreed July 2020; mainly the Recovery and Resilience Facility (green and digital).**"],
["Politics","**Franco-German €500bn grant proposal vs. the Frugal Four (NL, AT, SE, DK).** **Scholz: a 'Hamiltonian moment'.**"],
["Not adopted","**Permanent coronabonds or fiscal union, mutualizing existing debt, bigger grants; the ESM credit line went unused (stigma).**"],
["The debate","For: **job retention avoided scarring; solidarity calmed markets**. Against: **moral hazard and a transfer union (frugal, ordoliberal); the German Constitutional Court ruling (May 2020); too small and temporary (left).**"],
["Ideology","**A pragmatic shift from ordoliberal orthodoxy toward Keynesian stabilization and limited solidarity; Varieties of Capitalism explains short-time work.**"],
["Effects","**GDP down about 6% in 2020 (a deep V); unemployment only about 7.2% → 8.6%, then record lows about 6.5%; inflation about 10.6% (Oct 2022); the ECB hiked from July 2022; reformed fiscal rules (2024).**"]]
};

const HOOKS={
us08:[["Wall Street first, Main Street later","Banks got TARP in weeks; homeowners got HAMP, which mostly failed."],["The three Rs","Rescue (Fed + TARP), Recovery Act (ARRA), Reform (Dodd-Frank). Then a fourth R: Retreat into austerity."],["Lehman Day","15 September 2008: the day the music stopped. Think 'mid-September meltdown'."],["787 vs. 1,200","ARRA was $787bn; Romer wanted about $1.2T. The gap is the 'too small' argument."],["The dog that didn't bark","QE critics predicted inflation. It never came: inflation stayed under 2% for a decade."]],
eu08:[["One money, no wallet","The euro had one currency but no shared budget, and no lender of last resort until Draghi."],["Troika = three","Commission, ECB, IMF: the three who wrote the bailout conditions."],["Three words that saved the euro","'Whatever it takes' (July 2012). OMT was never used; the promise was enough."],["Double dip","The GDP line dips in 2009 and again in 2012: two Ws, two recessions."],["The 90% spreadsheet","Reinhart–Rogoff's 90% debt threshold came with an Excel error found by a grad student (Herndon)."]],
us20:[["Go big or go home","The lesson of 2009: too little is worse than too much."],["Checks, Jobs benefits, PPP","CARES in three words: checks, +$600 a week, PPP."],["2.2 + 0.9 + 1.9","CARES + December 2020 + ARP: about $5 trillion in a year."],["Team Transitory vs. Team Summers","Who was right about inflation? Both, partly: supply shocks and stimulus."],["Fired, then rehired","The US let workers be laid off and rehired them fast. Europe never let them go."]],
eu20:[["Keep the worker, cut the hours","Kurzarbeit: Germany's export that saved Europe's jobs in 2020."],["Hamilton in Brussels","NGEU = the EU borrowing together for the first time; Scholz compared it to Hamilton taking on state debts in 1790."],["390 + 360 = 750","NGEU grants + loans = €750bn."],["PEPP = Pandemic Emergency Purchase Programme","€750bn → €1,850bn. The ECB learned from 2010: act on day one."],["Frugal Four","Netherlands, Austria, Sweden, Denmark ('NASD'): the loans-not-grants camp."]],
eu:[["Rome '57, Maastricht '93, Euro '99","Treaty of Rome 1957 (EEC), Maastricht 1993 (EU), euro 1999."],["27 / 21 / 29","EU / eurozone / Schengen. Count them in that order."],["2 / 3 / 60","2% ECB inflation target, 3% deficit limit, 60% debt limit."],["GNI pays the bills","Most EU money is GNI-based contributions (about 65%), not VAT (about 16%)."],["Like a US state, without Washington","Euro countries can't print money, like US states, but there's no big federal budget behind them."]],
terms:[["Counter = against","Countercyclical leans against the cycle: spend in busts, save in booms."],["Overheating = engine redlining","Demand pushes the economy past capacity, and prices rise."],["Moral hazard = insurance makes you careless","If you know you'll be bailed out, you take more risks."],["Zero lower bound = the floor","Rates can't go much below zero, so central banks turn to QE."],["Doom loop = banks and states on one rope","When one falls, it drags the other down."]],
lens:[["K vs. N vs. O","Keynes: spend. Neoliberal: let markets adjust. Ordoliberal: follow the rules."],["Minsky = calm before the storm","Stability breeds instability."],["MMT = 'you can't run out of your own money'","…but euro countries don't have their own money."],["Polanyi = the backlash","Markets disrupt society, society pushes back (populism)."],["VoC = fire vs. keep","Liberal market economies (US) fire; coordinated ones (Germany) keep workers on short hours."]]
};

const TQUIZ={
us08:[
["What triggered the acute phase of the 2008 crisis?",["Bear Stearns' rescue","Lehman Brothers' bankruptcy on 15 Sept 2008","The Dodd-Frank Act","The 2011 debt-ceiling crisis"],1,"Lehman's failure froze credit markets worldwide."],
["How large was TARP?",["$787bn","$700bn","$2.2T","$1.2T"],1,"$700bn authorized in October 2008; $787bn was ARRA."],
["Why did the Fed use QE?",["Inflation was too high","Interest rates were already at zero","Congress ordered it","To bail out GM"],1,"At the zero lower bound it bought bonds to push long-term rates down."],
["Which was NOT adopted after 2008?",["Bank stress tests","Mortgage principal write-downs on a large scale","Dodd-Frank","QE"],1,"HAMP fell short and cramdown was defeated."],
["The main left critique of the US response is that:",["It caused inflation","The stimulus was too small and banks were favored over households","Rates were too high","There was no bank rescue"],1,"Krugman and Stiglitz: a lost decade for workers."],
["What did sequestration (2013) represent?",["A new stimulus","Austerity while unemployment was still high","A bank bailout","QE3"],1,"Automatic spending cuts from the 2011 Budget Control Act."]],
eu08:[
["What design flaw made the euro crisis possible?",["Too many members","Monetary union without fiscal union or a lender of last resort","High tariffs","Floating exchange rates"],1,"One currency, no common budget, no backstop for governments."],
["Who were the Troika?",["Germany, France, Italy","Commission, ECB, IMF","ECB, Fed, Bank of England","ESM, EFSF, EIB"],1,"They set the bailout conditions."],
["What did the ECB do in 2011 that critics call a mistake?",["Started QE","Raised rates twice","Cut rates to zero","Bailed out Greece"],1,"April and July 2011 hikes under Trichet."],
["Why couldn't Greece devalue?",["The IMF forbade it","It used the euro","Its debts were in dollars","It wasn't allowed to leave Schengen"],1,"So it had to cut wages and prices instead (internal devaluation)."],
["Which study undercut the case for austerity?",["Alesina and Ardagna","Blanchard and Leigh (IMF, 2013) on multipliers","Reinhart and Rogoff","Mundell"],1,"The IMF found multipliers had been underestimated."],
["What did the euro-area GDP chart show after 2008?",["A V-shaped recovery","A double dip in 2011–13","No recession","Faster growth than the US"],1,"The 2008 peak was regained only about 2015."]],
us20:[
["What kind of shock was 2020?",["A housing bubble","An external, non-financial shock to supply and demand","A sovereign debt crisis","A banking panic"],1,"A public-health shutdown."],
["Which was in the CARES Act?",["$1,400 checks","+$600 a week in unemployment benefits and PPP","The Child Tax Credit expansion","CHIPS"],1,"$1,400 checks and the CTC were in the ARP (2021)."],
["Summers' warning about the ARP was that it:",["Was too small","Was about three times the output gap and risked inflation","Ignored banks","Raised taxes"],1,"Inflation reached about 9% in 2022."],
["Which policy did the US NOT use in 2020?",["Unemployment benefits","European-style job retention subsidies","Stimulus checks","Fed QE"],1,"PPP was the closest substitute."],
["US inflation peaked at about:",["4%","6%","9.1% (June 2022)","15%"],2,"Then fell to about 3% in 2023."],
["What happened to the top 1% share after 2020?",["It fell steadily","It dipped in 2020, then jumped to records","No change","It halved"],1,"The asset boom (Krugman chart)."]],
eu20:[
["What was PEPP?",["An EU grant fund","The ECB's Pandemic Emergency Purchase Programme","A German wage subsidy","A bailout for Italy"],1,"€750bn, raised to €1,850bn."],
["How was NGEU financed?",["National VAT","Joint borrowing by the Commission on behalf of the EU","ECB money creation","IMF loans"],1,"The first large joint EU borrowing."],
["What does SURE fund?",["Banks","Short-time work schemes","Green energy","Vaccine purchases"],1,"Up to €100bn in loans."],
["Who opposed large NGEU grants?",["France and Germany","The Frugal Four","Italy and Spain","The ECB"],1,"Netherlands, Austria, Sweden, Denmark."],
["Why didn't euro-area unemployment spike in 2020?",["Lockdowns were shorter","Short-time work kept workers attached to jobs","Firms were barred from closing","The ECB hired workers"],1,"It rose only to about 8.6%."],
["Which phrase describes NGEU?",["'Whatever it takes'","A 'Hamiltonian moment'","'Too big to fail'","'Expansionary austerity'"],1,"Olaf Scholz's phrase."]],
eu:[
["When did the EEC begin?",["1951","1958 (Treaty of Rome signed 1957)","1993","1999"],1,"Negotiated in 1956, signed 1957, began 1958."],
["What did the Maastricht Treaty create (in effect 1993)?",["The EEC","The European Union and the path to the euro","Schengen","The ECSC"],1,"Plus the convergence criteria."],
["Which country is in Schengen but not the EU?",["Ireland","Norway","Poland","Cyprus"],1,"Also Switzerland, Iceland, Liechtenstein."],
["The SGP limits are:",["2% deficit, 50% debt","3% deficit, 60% debt","1% deficit, 90% debt","3% inflation, 60% debt"],1,"Plus the ECB's 2% inflation target."],
["The EU budget's largest revenue source is:",["VAT","GNI-based national contributions","Customs duties","Income tax"],1,"About 65% in 2025; VAT about 16%."],
["How does the ECB's mandate differ from the Fed's?",["The ECB has a dual mandate","The ECB targets price stability only; the Fed has a dual mandate","They are identical","The ECB targets unemployment"],1,"The Fed: maximum employment and stable prices."]],
lens:[
["Which school says austerity in a slump is self-defeating?",["Ordoliberal","Keynesian","Monetarist","Expansionary austerity"],1,"The paradox of thrift."],
["Ordoliberalism stresses:",["Abolishing markets","Strong rules, stability and fiscal discipline","Unlimited deficits","Workers' control"],1,"Germany's 'stability culture'."],
["Minsky is most useful for explaining:",["The 2020 job losses","The origin of the 2008 crisis","Kurzarbeit","The Treaty of Rome"],1,"Stability breeds instability."],
["MMT says the real limit on a currency issuer's spending is:",["The debt ratio","Inflation","Tax revenue","The EU treaty"],1,"Not solvency."],
["Varieties of Capitalism explains:",["Why the US had 14.7% unemployment vs. 8.6% in Europe in 2020","The 2022 inflation","The doom loop","QE"],0,"Liberal vs. coordinated market economies."],
["Polanyi's 'double movement' explains:",["QE","The populist backlash after market disruption","The ECB's mandate","Securitization"],1,"Society protects itself from markets."]]
};
