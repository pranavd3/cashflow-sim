const n=[{code:"AL",name:"Alabama",ruleYear:2026,start:"FEDERAL_AGI",single:[[0,.02],[500,.04],[3e3,.05]],joint:[[0,.02],[1e3,.04],[6e3,.05]],headOfHousehold:null,standardDeduction:[3e3,8500,3e3],usesFederalStandardDeduction:!1,exemptionPerPerson:1500,exemptionCreditPerPerson:0,retirementDeductible:!0,special:"ALABAMA",localAverage:0,notes:["Rates from 2% to 5% after a standard deduction and a $1,500 exemption per person.","All of your federal income tax is deductible.","The standard deduction shrinks above $25,499 of income, to no less than $2,500 ($5,000 joint).","A few cities, such as Birmingham, add an occupational tax; enter it as your own local rate.","Head of household uses the single amounts here; the state's own head of household figures aren't included yet."]},{code:"AK",name:"Alaska",ruleYear:2026,start:"NONE",single:[[0,0]],joint:[[0,0]],headOfHousehold:null,standardDeduction:[0,0,0],usesFederalStandardDeduction:!1,exemptionPerPerson:0,exemptionCreditPerPerson:0,retirementDeductible:!0,special:"NONE",localAverage:0,notes:["Alaska has no income tax on wages."]},{code:"AZ",name:"Arizona",ruleYear:2026,start:"FEDERAL_AGI",single:[[0,.025]],joint:[[0,.025]],headOfHousehold:null,standardDeduction:[8350,16700,8350],usesFederalStandardDeduction:!1,exemptionPerPerson:0,exemptionCreditPerPerson:0,retirementDeductible:!0,special:"NONE",localAverage:0,notes:["Flat 2.5% after an $8,350 standard deduction ($16,700 joint)."]},{code:"AR",name:"Arkansas",ruleYear:2025,start:"FEDERAL_AGI",single:[[0,.02],[4600,.039]],joint:[[0,.02],[4600,.039]],headOfHousehold:null,standardDeduction:[2470,4940,2470],usesFederalStandardDeduction:!1,exemptionPerPerson:0,exemptionCreditPerPerson:29,retirementDeductible:!0,special:"ARKANSAS_LOW_INCOME_TABLE",localAverage:0,notes:["2%, then 3.9% above $4,600, after a $2,470 standard deduction, less a $29 credit per person.",`Net income of $92,300 or less uses a low-income table: nothing below $5,500, then 2% to 3.9%. The small "bracket adjustment" near $92,300 isn't included.`,"Figures are 2025's; 2026's weren't published when this was written.","Head of household uses the single amounts here; the state's own head of household figures aren't included yet."]},{code:"CA",name:"California",ruleYear:2025,start:"FEDERAL_AGI",single:[[0,.01],[11079,.02],[26264,.04],[41452,.06],[57542,.08],[72724,.093],[371479,.103],[445771,.113],[742953,.123],[1e6,.133]],joint:[[0,.01],[22158,.02],[52528,.04],[82904,.06],[115084,.08],[145448,.093],[742958,.103],[891542,.113],[1e6,.123],[1485906,.133]],headOfHousehold:null,standardDeduction:[5540,11080,5540],usesFederalStandardDeduction:!1,exemptionPerPerson:0,exemptionCreditPerPerson:153,retirementDeductible:!0,special:"NONE",localAverage:0,notes:["Rates from 1% to 13.3% after a $5,540 standard deduction ($11,080 joint), less a $153 credit per person.","California taxes HSA contributions, so they don't lower state tax here.","State Disability Insurance (1.3% of pay) comes out of each paycheck too.","Brackets are 2025's; 2026's weren't published when this was written.","Head of household uses the single amounts here; the state's own head of household figures aren't included yet."]},{code:"CO",name:"Colorado",ruleYear:2026,start:"FEDERAL_TAXABLE",single:[[0,.044]],joint:[[0,.044]],headOfHousehold:null,standardDeduction:[0,0,0],usesFederalStandardDeduction:!1,exemptionPerPerson:0,exemptionCreditPerPerson:0,retirementDeductible:!0,special:"NONE",localAverage:0,notes:["Flat 4.4% on federal taxable income (after the federal deduction).","Denver and a few other cities charge a small monthly head tax; Denver's is included."]},{code:"CT",name:"Connecticut",ruleYear:2026,start:"FEDERAL_AGI",single:[[0,.02],[1e4,.045],[5e4,.055],[1e5,.06],[2e5,.065],[25e4,.069],[5e5,.0699]],joint:[[0,.02],[2e4,.045],[1e5,.055],[2e5,.06],[4e5,.065],[5e5,.069],[1e6,.0699]],headOfHousehold:null,standardDeduction:[0,0,0],usesFederalStandardDeduction:!1,exemptionPerPerson:0,exemptionCreditPerPerson:0,retirementDeductible:!0,special:"CONNECTICUT",localAverage:0,notes:["Rates from 2% to 6.99% after a $15,000 exemption ($24,000 joint) that phases out above $30,000 ($48,000).","Above $56,500 of income ($100,500 joint) the 2% bracket phases out, and higher incomes pay recapture amounts.","Connecticut's personal tax credit (1% to 75% of tax, for incomes up to about $64,500 single) isn't included, so lower incomes come out high.","Paid Leave (0.5% of pay) comes out of each paycheck too.","Head of household uses the single amounts here; the state's own head of household figures aren't included yet."]},{code:"DE",name:"Delaware",ruleYear:2026,start:"FEDERAL_AGI",single:[[0,0],[2e3,.022],[5e3,.039],[1e4,.048],[2e4,.052],[25e3,.0555],[6e4,.066]],joint:[[0,0],[2e3,.022],[5e3,.039],[1e4,.048],[2e4,.052],[25e3,.0555],[6e4,.066]],headOfHousehold:null,standardDeduction:[3250,6500,3250],usesFederalStandardDeduction:!1,exemptionPerPerson:0,exemptionCreditPerPerson:110,retirementDeductible:!0,special:"NONE",localAverage:0,notes:["No tax on the first $2,000, then rates up to 6.6%, after a $3,250 standard deduction, less a $110 credit per person.","Wilmington's 1.25% wage tax isn't listed yet; enter it as your own local rate.","Head of household uses the single amounts here; the state's own head of household figures aren't included yet."]},{code:"DC",name:"District of Columbia",ruleYear:2026,start:"FEDERAL_AGI",single:[[0,.04],[1e4,.06],[4e4,.065],[6e4,.085],[25e4,.0925],[5e5,.0975],[1e6,.1075]],joint:[[0,.04],[1e4,.06],[4e4,.065],[6e4,.085],[25e4,.0925],[5e5,.0975],[1e6,.1075]],headOfHousehold:null,standardDeduction:[0,0,0],usesFederalStandardDeduction:!0,exemptionPerPerson:0,exemptionCreditPerPerson:0,retirementDeductible:!0,special:"NONE",localAverage:0,notes:["Rates from 4% to 10.75% after the federal standard deduction.","DC can't tax people who work there but live elsewhere."]},{code:"FL",name:"Florida",ruleYear:2026,start:"NONE",single:[[0,0]],joint:[[0,0]],headOfHousehold:null,standardDeduction:[0,0,0],usesFederalStandardDeduction:!1,exemptionPerPerson:0,exemptionCreditPerPerson:0,retirementDeductible:!0,special:"NONE",localAverage:0,notes:["Florida has no income tax on wages."]},{code:"GA",name:"Georgia",ruleYear:2026,start:"FEDERAL_AGI",single:[[0,.0519]],joint:[[0,.0519]],headOfHousehold:null,standardDeduction:[12e3,24e3,12e3],usesFederalStandardDeduction:!1,exemptionPerPerson:0,exemptionCreditPerPerson:0,retirementDeductible:!0,special:"NONE",localAverage:0,notes:["Flat 5.19% after a $12,000 standard deduction ($24,000 joint)."]},{code:"HI",name:"Hawaii",ruleYear:2026,start:"FEDERAL_AGI",single:[[0,.014],[9600,.032],[14400,.055],[19200,.064],[24e3,.068],[36e3,.072],[48e3,.076],[125e3,.079],[175e3,.0825],[225e3,.09],[275e3,.1],[325e3,.11]],joint:[[0,.014],[19200,.032],[28800,.055],[38400,.064],[48e3,.068],[72e3,.072],[96e3,.076],[25e4,.079],[35e4,.0825],[45e4,.09],[55e4,.1],[65e4,.11]],headOfHousehold:null,standardDeduction:[4400,8800,4400],usesFederalStandardDeduction:!1,exemptionPerPerson:1144,exemptionCreditPerPerson:0,retirementDeductible:!0,special:"NONE",localAverage:0,notes:["Rates from 1.4% to 11% after a $4,400 standard deduction and a $1,144 exemption per person.","Temporary Disability Insurance (0.5% of pay, at most $7.50 a week) comes out of each paycheck too.","Head of household uses the single amounts here; the state's own head of household figures aren't included yet."]},{code:"ID",name:"Idaho",ruleYear:2025,start:"FEDERAL_TAXABLE",single:[[0,0],[4811,.053]],joint:[[0,0],[9622,.053]],headOfHousehold:null,standardDeduction:[0,0,0],usesFederalStandardDeduction:!1,exemptionPerPerson:0,exemptionCreditPerPerson:0,retirementDeductible:!0,special:"NONE",localAverage:0,notes:["No tax on the first $4,811 of federal taxable income ($9,622 joint), then 5.3%.","Bracket widths are 2025's; 2026's weren't published when this was written.","Head of household uses the single amounts here; the state's own head of household figures aren't included yet."]},{code:"IL",name:"Illinois",ruleYear:2026,start:"FEDERAL_AGI",single:[[0,.0495]],joint:[[0,.0495]],headOfHousehold:null,standardDeduction:[0,0,0],usesFederalStandardDeduction:!1,exemptionPerPerson:2925,exemptionCreditPerPerson:0,retirementDeductible:!0,special:"ILLINOIS_EXEMPTION_LIMIT",localAverage:0,notes:["Flat 4.95% after a $2,925 exemption per person, which isn't allowed above $250,000 of income ($500,000 joint)."]},{code:"IN",name:"Indiana",ruleYear:2026,start:"FEDERAL_AGI",single:[[0,.0295]],joint:[[0,.0295]],headOfHousehold:null,standardDeduction:[0,0,0],usesFederalStandardDeduction:!1,exemptionPerPerson:1e3,exemptionCreditPerPerson:0,retirementDeductible:!0,special:"NONE",localAverage:.0035,notes:["Flat 2.95% after a $1,000 exemption per person.","Every Indiana county adds its own income tax; enter yours as the local tax."]},{code:"IA",name:"Iowa",ruleYear:2026,start:"FEDERAL_TAXABLE",single:[[0,.038]],joint:[[0,.038]],headOfHousehold:null,standardDeduction:[0,0,0],usesFederalStandardDeduction:!1,exemptionPerPerson:0,exemptionCreditPerPerson:40,retirementDeductible:!0,special:"NONE",localAverage:8e-4,notes:["Flat 3.8% on federal taxable income (after the federal deduction), less a $40 credit per person.","Some school districts add a small surtax; enter it as the local tax."]},{code:"KS",name:"Kansas",ruleYear:2026,start:"FEDERAL_AGI",single:[[0,.052],[23e3,.0558]],joint:[[0,.052],[46e3,.0558]],headOfHousehold:null,standardDeduction:[3605,8240,3605],usesFederalStandardDeduction:!1,exemptionPerPerson:9160,exemptionCreditPerPerson:0,retirementDeductible:!0,special:"NONE",localAverage:0,notes:["5.2%, then 5.58% above $23,000 ($46,000 joint), after a $9,160 exemption per person.","Head of household uses the single amounts here; the state's own head of household figures aren't included yet.","Uses the state's standard deduction; state itemized deductions aren't included."]},{code:"KY",name:"Kentucky",ruleYear:2026,start:"FEDERAL_AGI",single:[[0,.035]],joint:[[0,.035]],headOfHousehold:null,standardDeduction:[3360,3360,3360],usesFederalStandardDeduction:!1,exemptionPerPerson:0,exemptionCreditPerPerson:0,retirementDeductible:!0,special:"NONE",localAverage:.0093,notes:["Flat 3.5% after a $3,360 standard deduction, which isn't doubled on a joint return.","Most Kentucky cities and counties tax wages too; enter yours as the local tax."]},{code:"LA",name:"Louisiana",ruleYear:2026,start:"FEDERAL_AGI",single:[[0,.03]],joint:[[0,.03]],headOfHousehold:null,standardDeduction:[12875,25750,12875],usesFederalStandardDeduction:!1,exemptionPerPerson:0,exemptionCreditPerPerson:0,retirementDeductible:!0,special:"NONE",localAverage:0,notes:["Flat 3% after a $12,875 standard deduction ($25,750 joint)."]},{code:"ME",name:"Maine",ruleYear:2026,start:"FEDERAL_AGI",single:[[0,.058],[27399,.0675],[64849,.0715]],joint:[[0,.058],[54849,.0675],[129749,.0715]],headOfHousehold:null,standardDeduction:[8350,16700,8350],usesFederalStandardDeduction:!1,exemptionPerPerson:5300,exemptionCreditPerPerson:0,retirementDeductible:!0,special:"NONE",localAverage:0,notes:["Rates from 5.8% to 7.15% after a standard deduction and a $5,300 exemption per person.","Maine phases its standard deduction out above $100,000 of income ($200,050 joint); that phase-out isn't included, so high incomes come out a little low.","Head of household uses the single amounts here; the state's own head of household figures aren't included yet."]},{code:"MD",name:"Maryland",ruleYear:2026,start:"FEDERAL_AGI",single:[[0,.02],[1e3,.03],[2e3,.04],[3e3,.0475],[1e5,.05],[125e3,.0525],[15e4,.055],[25e4,.0575],[5e5,.0625],[1e6,.065]],joint:[[0,.02],[1e3,.03],[2e3,.04],[3e3,.0475],[15e4,.05],[175e3,.0525],[225e3,.055],[3e5,.0575],[6e5,.0625],[12e5,.065]],headOfHousehold:null,standardDeduction:[3350,6700,3350],usesFederalStandardDeduction:!1,exemptionPerPerson:3200,exemptionCreditPerPerson:0,retirementDeductible:!0,special:"MARYLAND_EXEMPTION_STEPS",localAverage:0,notes:["Rates from 2% to 6.5% after a $3,350 standard deduction and a $3,200 exemption per person, which steps down above $100,000 ($150,000 joint).","Every county adds its own income tax on Maryland taxable income; pick yours.","People who work in Maryland but live in a state without an agreement pay a 2.25% nonresident tax instead.","Head of household uses the single amounts here; the state's own head of household figures aren't included yet."]},{code:"MA",name:"Massachusetts",ruleYear:2025,start:"FEDERAL_AGI",single:[[0,.05],[1083150,.09]],joint:[[0,.05],[1083150,.09]],headOfHousehold:null,standardDeduction:[0,0,0],usesFederalStandardDeduction:!1,exemptionPerPerson:4400,exemptionCreditPerPerson:0,retirementDeductible:!0,special:"NONE",localAverage:0,notes:["Flat 5% after a $4,400 exemption per person, plus 4% more above $1,083,150.","The surtax threshold is 2025's; 2026's wasn't published when this was written.","Massachusetts' 0.46% paid leave payroll deduction isn't included.","Head of household uses the single amounts here; the state's own head of household figures aren't included yet."]},{code:"MI",name:"Michigan",ruleYear:2026,start:"FEDERAL_AGI",single:[[0,.0425]],joint:[[0,.0425]],headOfHousehold:null,standardDeduction:[0,0,0],usesFederalStandardDeduction:!1,exemptionPerPerson:5900,exemptionCreditPerPerson:0,retirementDeductible:!0,special:"NONE",localAverage:.0016,notes:["Flat 4.25% after a $5,900 exemption per person.","Detroit and about two dozen cities add a city income tax; enter yours as the local tax."]},{code:"MN",name:"Minnesota",ruleYear:2026,start:"FEDERAL_AGI",single:[[0,.0535],[33310,.068],[109430,.0785],[203150,.0985]],joint:[[0,.0535],[48700,.068],[193480,.0785],[337930,.0985]],headOfHousehold:null,standardDeduction:[15300,30600,15300],usesFederalStandardDeduction:!1,exemptionPerPerson:0,exemptionCreditPerPerson:0,retirementDeductible:!0,special:"MINNESOTA_DEDUCTION_PHASE_OUT",localAverage:0,notes:["The standard deduction shrinks above $244,400 of income.","Head of household uses the single amounts here; the state's own head of household figures aren't included yet.","Uses the state's standard deduction; state itemized deductions aren't included."]},{code:"MS",name:"Mississippi",ruleYear:2026,start:"FEDERAL_AGI",single:[[0,0],[1e4,.04]],joint:[[0,0],[1e4,.04]],headOfHousehold:null,standardDeduction:[2300,4600,2300],usesFederalStandardDeduction:!1,exemptionPerPerson:6e3,exemptionCreditPerPerson:0,retirementDeductible:!0,special:"NONE",localAverage:0,notes:["No tax on the first $10,000 of taxable income, then 4%, after a $2,300 standard deduction and a $6,000 exemption per person.","Head of household uses the single amounts here; the state's own head of household figures aren't included yet."]},{code:"MO",name:"Missouri",ruleYear:2026,start:"FEDERAL_AGI",single:[[0,0],[1348,.02],[2696,.025],[4044,.03],[5392,.035],[6740,.04],[8088,.045],[9436,.047]],joint:[[0,0],[1348,.02],[2696,.025],[4044,.03],[5392,.035],[6740,.04],[8088,.045],[9436,.047]],headOfHousehold:null,standardDeduction:[0,0,0],usesFederalStandardDeduction:!0,exemptionPerPerson:0,exemptionCreditPerPerson:0,retirementDeductible:!0,special:"MISSOURI_FEDERAL_DEDUCTION",localAverage:.0018,notes:["Takes the federal standard deduction, then rates up to 4.7%.","Deducts part of your federal tax: 35% up to $25,000 of income, falling to none above $125,000, at most $5,000 ($10,000 joint).","Kansas City and St. Louis add a 1% earnings tax; enter it as the local tax."]},{code:"MT",name:"Montana",ruleYear:2026,start:"FEDERAL_TAXABLE",single:[[0,.047],[47500,.0565]],joint:[[0,.047],[95e3,.0565]],headOfHousehold:null,standardDeduction:[0,0,0],usesFederalStandardDeduction:!1,exemptionPerPerson:0,exemptionCreditPerPerson:0,retirementDeductible:!0,special:"NONE",localAverage:0,notes:["4.7%, then 5.65% above $47,500 ($95,000 joint), on federal taxable income.","Head of household uses the single amounts here; the state's own head of household figures aren't included yet."]},{code:"NE",name:"Nebraska",ruleYear:2026,start:"FEDERAL_AGI",single:[[0,.0246],[4130,.0351],[24760,.0455]],joint:[[0,.0246],[8250,.0351],[49530,.0455]],headOfHousehold:null,standardDeduction:[8850,17700,8850],usesFederalStandardDeduction:!1,exemptionPerPerson:0,exemptionCreditPerPerson:176,retirementDeductible:!0,special:"NONE",localAverage:0,notes:["Rates up to 4.55%, less a $176 credit per person.","Head of household uses the single amounts here; the state's own head of household figures aren't included yet.","Uses the state's standard deduction; state itemized deductions aren't included."]},{code:"NV",name:"Nevada",ruleYear:2026,start:"NONE",single:[[0,0]],joint:[[0,0]],headOfHousehold:null,standardDeduction:[0,0,0],usesFederalStandardDeduction:!1,exemptionPerPerson:0,exemptionCreditPerPerson:0,retirementDeductible:!0,special:"NONE",localAverage:0,notes:["Nevada has no income tax on wages."]},{code:"NH",name:"New Hampshire",ruleYear:2026,start:"NONE",single:[[0,0]],joint:[[0,0]],headOfHousehold:null,standardDeduction:[0,0,0],usesFederalStandardDeduction:!1,exemptionPerPerson:0,exemptionCreditPerPerson:0,retirementDeductible:!0,special:"NONE",localAverage:0,notes:["New Hampshire has no income tax on wages."]},{code:"NJ",name:"New Jersey",ruleYear:2026,start:"FEDERAL_AGI",single:[[0,.014],[2e4,.0175],[35e3,.035],[4e4,.0553],[75e3,.0637],[5e5,.0897],[1e6,.1075]],joint:[[0,.014],[2e4,.0175],[5e4,.0245],[7e4,.035],[8e4,.0553],[15e4,.0637],[5e5,.0897],[1e6,.1075]],headOfHousehold:null,standardDeduction:[0,0,0],usesFederalStandardDeduction:!1,exemptionPerPerson:1e3,exemptionCreditPerPerson:0,retirementDeductible:!0,special:"NONE",localAverage:0,notes:["Rates from 1.4% to 10.75% after a $1,000 exemption per person; no standard deduction.","Head of household uses the single amounts here; the state's own head of household figures aren't included yet."]},{code:"NM",name:"New Mexico",ruleYear:2026,start:"FEDERAL_TAXABLE",single:[[0,.015],[5500,.032],[16500,.043],[33500,.047],[66500,.049],[21e4,.059]],joint:[[0,.015],[8e3,.032],[25e3,.043],[5e4,.047],[1e5,.049],[315e3,.059]],headOfHousehold:null,standardDeduction:[0,0,0],usesFederalStandardDeduction:!1,exemptionPerPerson:0,exemptionCreditPerPerson:0,retirementDeductible:!0,special:"NONE",localAverage:0,notes:["Rates from 1.5% to 5.9% on federal taxable income.","Head of household uses the single amounts here; the state's own head of household figures aren't included yet."]},{code:"NY",name:"New York",ruleYear:2026,start:"FEDERAL_AGI",single:[[0,.039],[8500,.044],[11700,.0515],[13900,.054],[80650,.059],[215400,.0685],[1077550,.0965],[5e6,.103],[25e6,.109]],joint:[[0,.039],[17150,.044],[23600,.0515],[27900,.054],[161550,.059],[323200,.0685],[2155350,.0965],[5e6,.103],[25e6,.109]],headOfHousehold:null,standardDeduction:[8e3,16050,8e3],usesFederalStandardDeduction:!1,exemptionPerPerson:0,exemptionCreditPerPerson:0,retirementDeductible:!0,special:"NONE",localAverage:.016,notes:["Rates from 3.9% to 10.9% after an $8,000 standard deduction ($16,050 joint).","New York City and Yonkers add their own income tax; enter it as the local tax.",`High earners' "tax benefit recapture" isn't included.`,"Head of household uses the single amounts here; the state's own head of household figures aren't included yet."]},{code:"NC",name:"North Carolina",ruleYear:2026,start:"FEDERAL_AGI",single:[[0,.0399]],joint:[[0,.0399]],headOfHousehold:null,standardDeduction:[12750,25500,12750],usesFederalStandardDeduction:!1,exemptionPerPerson:0,exemptionCreditPerPerson:0,retirementDeductible:!0,special:"NONE",localAverage:0,notes:["Flat 3.99% after a $12,750 standard deduction ($25,500 joint)."]},{code:"ND",name:"North Dakota",ruleYear:2025,start:"FEDERAL_TAXABLE",single:[[0,0],[48475,.0195],[244825,.025]],joint:[[0,0],[80975,.0195],[298075,.025]],headOfHousehold:null,standardDeduction:[0,0,0],usesFederalStandardDeduction:!1,exemptionPerPerson:0,exemptionCreditPerPerson:0,retirementDeductible:!0,special:"NONE",localAverage:0,notes:["Starts from federal taxable income; no tax on the first $48,475 ($80,975 joint), then 1.95% and 2.5%.","Bracket widths are 2025's; 2026's weren't published when this was written.","Head of household uses the single amounts here; the state's own head of household figures aren't included yet."]},{code:"OH",name:"Ohio",ruleYear:2026,start:"FEDERAL_AGI",single:[[0,0],[26050,.0275]],joint:[[0,0],[26050,.0275]],headOfHousehold:null,standardDeduction:[0,0,0],usesFederalStandardDeduction:!1,exemptionPerPerson:0,exemptionCreditPerPerson:0,retirementDeductible:!0,special:"OHIO_EXEMPTION_TIERS",localAverage:.012,notes:["No tax on the first $26,050 of taxable income, then 2.75%.","The exemption per person is $2,400 up to $40,000 of income, $2,150 up to $80,000, $1,900 below $500,000.","Most Ohio cities tax wages too, often 2–2.5%; enter yours as the local tax.","Ohio's small credits (such as the $20 exemption credit) aren't included."]},{code:"OK",name:"Oklahoma",ruleYear:2026,start:"FEDERAL_AGI",single:[[0,0],[3750,.025],[4900,.035],[7200,.045]],joint:[[0,0],[7500,.025],[9800,.035],[14400,.045]],headOfHousehold:null,standardDeduction:[6350,12700,6350],usesFederalStandardDeduction:!1,exemptionPerPerson:1e3,exemptionCreditPerPerson:0,retirementDeductible:!0,special:"NONE",localAverage:0,notes:["No tax on the first $3,750 ($7,500 joint), then rates up to 4.5%, after a $6,350 standard deduction and a $1,000 exemption per person.","Head of household uses the single amounts here; the state's own head of household figures aren't included yet."]},{code:"OR",name:"Oregon",ruleYear:2026,start:"FEDERAL_AGI",single:[[0,.0475],[4550,.0675],[11400,.0875],[125e3,.099]],joint:[[0,.0475],[9100,.0675],[22800,.0875],[25e4,.099]],headOfHousehold:null,standardDeduction:[2910,5820,2910],usesFederalStandardDeduction:!1,exemptionPerPerson:0,exemptionCreditPerPerson:256,retirementDeductible:!0,special:"OREGON",localAverage:0,notes:["Rates from 4.75% to 9.9% after a $2,910 standard deduction, less a $256 credit per person (none above $100,000 of income, $200,000 joint).","Up to $8,500 of federal tax is deductible, shrinking to none between $125,000 and $145,000 of income (2025 limits).","Paid Leave Oregon (0.6% of pay) comes out of each paycheck too.","Portland's Metro and Multnomah County taxes apply to high incomes; pick your county.","Head of household uses the single amounts here; the state's own head of household figures aren't included yet."]},{code:"PA",name:"Pennsylvania",ruleYear:2026,start:"FEDERAL_AGI",single:[[0,.0307]],joint:[[0,.0307]],headOfHousehold:null,standardDeduction:[0,0,0],usesFederalStandardDeduction:!1,exemptionPerPerson:0,exemptionCreditPerPerson:0,retirementDeductible:!1,special:"NONE",localAverage:.0099,notes:["Flat 3.07% on pay, with no standard deduction or exemption.","Pennsylvania taxes 401(k) contributions; they don't lower state tax here.","Almost every town adds an earned income tax, often 1–2%; enter yours as the local tax.","Pennsylvania's Tax Forgiveness for low incomes is a credit and isn't included."]},{code:"RI",name:"Rhode Island",ruleYear:2026,start:"FEDERAL_AGI",single:[[0,.0375],[82050,.0475],[186450,.0599]],joint:[[0,.0375],[82050,.0475],[186450,.0599]],headOfHousehold:null,standardDeduction:[11200,22400,11200],usesFederalStandardDeduction:!1,exemptionPerPerson:5250,exemptionCreditPerPerson:0,retirementDeductible:!0,special:"RHODE_ISLAND_PHASE_OUT",localAverage:0,notes:["Rates from 3.75% to 5.99% after a standard deduction and a $5,250 exemption per person.","Both phase out between $261,000 and $290,800 of income.","Head of household uses the single amounts here; the state's own head of household figures aren't included yet."]},{code:"SC",name:"South Carolina",ruleYear:2026,start:"FEDERAL_AGI",single:[[0,0],[3640,.03],[18230,.06]],joint:[[0,0],[3640,.03],[18230,.06]],headOfHousehold:null,standardDeduction:[8350,16700,8350],usesFederalStandardDeduction:!1,exemptionPerPerson:0,exemptionCreditPerPerson:0,retirementDeductible:!0,special:"NONE",localAverage:0,notes:["No tax on the first $3,640, then 3% and 6%, after an $8,350 standard deduction ($16,700 joint).","Head of household uses the single amounts here; the state's own head of household figures aren't included yet."]},{code:"SD",name:"South Dakota",ruleYear:2026,start:"NONE",single:[[0,0]],joint:[[0,0]],headOfHousehold:null,standardDeduction:[0,0,0],usesFederalStandardDeduction:!1,exemptionPerPerson:0,exemptionCreditPerPerson:0,retirementDeductible:!0,special:"NONE",localAverage:0,notes:["South Dakota has no income tax on wages."]},{code:"TN",name:"Tennessee",ruleYear:2026,start:"NONE",single:[[0,0]],joint:[[0,0]],headOfHousehold:null,standardDeduction:[0,0,0],usesFederalStandardDeduction:!1,exemptionPerPerson:0,exemptionCreditPerPerson:0,retirementDeductible:!0,special:"NONE",localAverage:0,notes:["Tennessee has no income tax on wages."]},{code:"TX",name:"Texas",ruleYear:2026,start:"NONE",single:[[0,0]],joint:[[0,0]],headOfHousehold:null,standardDeduction:[0,0,0],usesFederalStandardDeduction:!1,exemptionPerPerson:0,exemptionCreditPerPerson:0,retirementDeductible:!0,special:"NONE",localAverage:0,notes:["Texas has no income tax on wages."]},{code:"UT",name:"Utah",ruleYear:2026,start:"FEDERAL_AGI",single:[[0,.045]],joint:[[0,.045]],headOfHousehold:null,standardDeduction:[0,0,0],usesFederalStandardDeduction:!1,exemptionPerPerson:0,exemptionCreditPerPerson:0,retirementDeductible:!0,special:"UTAH_CREDIT",localAverage:0,notes:["Flat 4.5%, less a credit of 6% of the federal standard deduction that shrinks by 1.3 cents per dollar of income above $18,213 ($36,426 joint; 2025 figures)."]},{code:"VT",name:"Vermont",ruleYear:2025,start:"FEDERAL_AGI",single:[[0,.0335],[49400,.066],[119700,.076],[249700,.0875]],joint:[[0,.0335],[82500,.066],[199450,.076],[304e3,.0875]],headOfHousehold:null,standardDeduction:[7650,15300,7650],usesFederalStandardDeduction:!1,exemptionPerPerson:5300,exemptionCreditPerPerson:0,retirementDeductible:!0,special:"VERMONT_MINIMUM",localAverage:0,notes:["Rates from 3.35% to 8.75% after a standard deduction and a $5,300 exemption per person.","Above $150,000 of income, tax is at least 3% of income.","Bracket widths and deductions are 2025's; 2026's weren't published when this was written.","Head of household uses the single amounts here; the state's own head of household figures aren't included yet."]},{code:"VA",name:"Virginia",ruleYear:2026,start:"FEDERAL_AGI",single:[[0,.02],[3e3,.03],[5e3,.05],[17e3,.0575]],joint:[[0,.02],[3e3,.03],[5e3,.05],[17e3,.0575]],headOfHousehold:null,standardDeduction:[8750,17500,8750],usesFederalStandardDeduction:!1,exemptionPerPerson:930,exemptionCreditPerPerson:0,retirementDeductible:!0,special:"NONE",localAverage:0,notes:["Rates from 2% to 5.75% after an $8,750 standard deduction and a $930 exemption per person.","Head of household uses the single amounts here; the state's own head of household figures aren't included yet."]},{code:"WA",name:"Washington",ruleYear:2026,start:"NONE",single:[[0,0]],joint:[[0,0]],headOfHousehold:null,standardDeduction:[0,0,0],usesFederalStandardDeduction:!1,exemptionPerPerson:0,exemptionCreditPerPerson:0,retirementDeductible:!0,special:"NONE",localAverage:0,notes:["Washington has no income tax on wages (only on large capital gains). Paid Leave (0.81%) and WA Cares long-term care (0.58%) come out of each paycheck."]},{code:"WV",name:"West Virginia",ruleYear:2026,start:"FEDERAL_AGI",single:[[0,.0222],[1e4,.0296],[25e3,.0333],[4e4,.0444],[6e4,.0482]],joint:[[0,.0222],[1e4,.0296],[25e3,.0333],[4e4,.0444],[6e4,.0482]],headOfHousehold:null,standardDeduction:[0,0,0],usesFederalStandardDeduction:!1,exemptionPerPerson:2e3,exemptionCreditPerPerson:0,retirementDeductible:!0,special:"NONE",localAverage:0,notes:["Rates from 2.22% to 4.82%, after a $2,000 exemption per person."]},{code:"WI",name:"Wisconsin",ruleYear:2026,start:"FEDERAL_AGI",single:[[0,.035],[15110,.044],[51950,.053],[332720,.0765]],joint:[[0,.035],[20150,.044],[69260,.053],[443630,.0765]],headOfHousehold:null,standardDeduction:[13960,25840,13960],usesFederalStandardDeduction:!1,exemptionPerPerson:700,exemptionCreditPerPerson:0,retirementDeductible:!0,special:"WISCONSIN_DEDUCTION_PHASE_OUT",localAverage:0,notes:["The standard deduction shrinks as income rises: from $20,119 to zero at $136,453 (joint: $29,039 to $159,690).","Head of household uses the single amounts here; the state's own head of household figures aren't included yet."]},{code:"WY",name:"Wyoming",ruleYear:2026,start:"NONE",single:[[0,0]],joint:[[0,0]],headOfHousehold:null,standardDeduction:[0,0,0],usesFederalStandardDeduction:!1,exemptionPerPerson:0,exemptionCreditPerPerson:0,retirementDeductible:!0,special:"NONE",localAverage:0,notes:["Wyoming has no income tax on wages."]}],o=`id,state,name,rule,counties,resident_rate,nonresident_rate,credit_share,credit_limit,exemption,flat_yearly,brackets,source\r
CO-DENVER,CO,Denver,HEAD_TAX,08031,,,,,,69,,denvergov.org Tax Guide Topic 61: $5.75 a month when earning $500 or more that month in Denver\r
IA-0657,IA,50-JASPER schools,IOWA_SCHOOL_DISTRICT,,0.1,,,,,,,https://revenue.iowa.gov/media/4382/download (2025 rates; 2026 not yet published)\r
IA-0009,IA,AGWSR schools,IOWA_SCHOOL_DISTRICT,,0.17,,,,,,,https://revenue.iowa.gov/media/4382/download (2025 rates; 2026 not yet published)\r
IA-0441,IA,AHSTW schools,IOWA_SCHOOL_DISTRICT,,0.01,,,,,,,https://revenue.iowa.gov/media/4382/download (2025 rates; 2026 not yet published)\r
IA-0018,IA,Adair-Casey schools,IOWA_SCHOOL_DISTRICT,,0.08,,,,,,,https://revenue.iowa.gov/media/4382/download (2025 rates; 2026 not yet published)\r
IA-0027,IA,Adel-Desoto-Minburn schools,IOWA_SCHOOL_DISTRICT,,0.0,,,,,,,https://revenue.iowa.gov/media/4382/download (2025 rates; 2026 not yet published)\r
IA-0063,IA,Akron-Westfield schools,IOWA_SCHOOL_DISTRICT,,0.12,,,,,,,https://revenue.iowa.gov/media/4382/download (2025 rates; 2026 not yet published)\r
IA-0072,IA,Albert City-Truesdale schools,IOWA_SCHOOL_DISTRICT,,0.0,,,,,,,https://revenue.iowa.gov/media/4382/download (2025 rates; 2026 not yet published)\r
IA-0081,IA,Albia schools,IOWA_SCHOOL_DISTRICT,,0.02,,,,,,,https://revenue.iowa.gov/media/4382/download (2025 rates; 2026 not yet published)\r
IA-0099,IA,Alburnett schools,IOWA_SCHOOL_DISTRICT,,0.05,,,,,,,https://revenue.iowa.gov/media/4382/download (2025 rates; 2026 not yet published)\r
IA-0108,IA,Alden schools,IOWA_SCHOOL_DISTRICT,,0.08,,,,,,,https://revenue.iowa.gov/media/4382/download (2025 rates; 2026 not yet published)\r
IA-0126,IA,Algona schools,IOWA_SCHOOL_DISTRICT,,0.06,,,,,,,https://revenue.iowa.gov/media/4382/download (2025 rates; 2026 not yet published)\r
IA-0135,IA,Allamakee schools,IOWA_SCHOOL_DISTRICT,,0.11,,,,,,,https://revenue.iowa.gov/media/4382/download (2025 rates; 2026 not yet published)\r
IA-0171,IA,Alta-Aurelia schools,IOWA_SCHOOL_DISTRICT,,0.09,,,,,,,https://revenue.iowa.gov/media/4382/download (2025 rates; 2026 not yet published)\r
IA-0225,IA,Ames schools,IOWA_SCHOOL_DISTRICT,,0.03,,,,,,,https://revenue.iowa.gov/media/4382/download (2025 rates; 2026 not yet published)\r
IA-0234,IA,Anamosa schools,IOWA_SCHOOL_DISTRICT,,0.08,,,,,,,https://revenue.iowa.gov/media/4382/download (2025 rates; 2026 not yet published)\r
IA-0243,IA,Andrew schools,IOWA_SCHOOL_DISTRICT,,0.05,,,,,,,https://revenue.iowa.gov/media/4382/download (2025 rates; 2026 not yet published)\r
IA-0261,IA,Ankeny schools,IOWA_SCHOOL_DISTRICT,,0.0,,,,,,,https://revenue.iowa.gov/media/4382/download (2025 rates; 2026 not yet published)\r
IA-0279,IA,Aplington-Parkersburg schools,IOWA_SCHOOL_DISTRICT,,0.07,,,,,,,https://revenue.iowa.gov/media/4382/download (2025 rates; 2026 not yet published)\r
IA-0355,IA,Ar-We-Va schools,IOWA_SCHOOL_DISTRICT,,0.05,,,,,,,https://revenue.iowa.gov/media/4382/download (2025 rates; 2026 not yet published)\r
IA-0387,IA,Atlantic schools,IOWA_SCHOOL_DISTRICT,,0.08,,,,,,,https://revenue.iowa.gov/media/4382/download (2025 rates; 2026 not yet published)\r
IA-0414,IA,Audubon schools,IOWA_SCHOOL_DISTRICT,,0.06,,,,,,,https://revenue.iowa.gov/media/4382/download (2025 rates; 2026 not yet published)\r
IA-0540,IA,BCLUW schools,IOWA_SCHOOL_DISTRICT,,0.05,,,,,,,https://revenue.iowa.gov/media/4382/download (2025 rates; 2026 not yet published)\r
IA-0472,IA,Ballard schools,IOWA_SCHOOL_DISTRICT,,0.02,,,,,,,https://revenue.iowa.gov/media/4382/download (2025 rates; 2026 not yet published)\r
IA-0513,IA,Baxter schools,IOWA_SCHOOL_DISTRICT,,0.09,,,,,,,https://revenue.iowa.gov/media/4382/download (2025 rates; 2026 not yet published)\r
IA-0549,IA,Bedford schools,IOWA_SCHOOL_DISTRICT,,0.07,,,,,,,https://revenue.iowa.gov/media/4382/download (2025 rates; 2026 not yet published)\r
IA-0576,IA,Belle Plaine schools,IOWA_SCHOOL_DISTRICT,,0.02,,,,,,,https://revenue.iowa.gov/media/4382/download (2025 rates; 2026 not yet published)\r
IA-0585,IA,Bellevue schools,IOWA_SCHOOL_DISTRICT,,0.07,,,,,,,https://revenue.iowa.gov/media/4382/download (2025 rates; 2026 not yet published)\r
IA-0594,IA,Belmond-Klemme schools,IOWA_SCHOOL_DISTRICT,,0.08,,,,,,,https://revenue.iowa.gov/media/4382/download (2025 rates; 2026 not yet published)\r
IA-0603,IA,Bennett schools,IOWA_SCHOOL_DISTRICT,,0.01,,,,,,,https://revenue.iowa.gov/media/4382/download (2025 rates; 2026 not yet published)\r
IA-0609,IA,Benton schools,IOWA_SCHOOL_DISTRICT,,0.08,,,,,,,https://revenue.iowa.gov/media/4382/download (2025 rates; 2026 not yet published)\r
IA-0621,IA,Bettendorf schools,IOWA_SCHOOL_DISTRICT,,0.0,,,,,,,https://revenue.iowa.gov/media/4382/download (2025 rates; 2026 not yet published)\r
IA-0720,IA,Bondurant-Farrar schools,IOWA_SCHOOL_DISTRICT,,0.0,,,,,,,https://revenue.iowa.gov/media/4382/download (2025 rates; 2026 not yet published)\r
IA-0729,IA,Boone schools,IOWA_SCHOOL_DISTRICT,,0.01,,,,,,,https://revenue.iowa.gov/media/4382/download (2025 rates; 2026 not yet published)\r
IA-0747,IA,Boyden-Hull schools,IOWA_SCHOOL_DISTRICT,,0.03,,,,,,,https://revenue.iowa.gov/media/4382/download (2025 rates; 2026 not yet published)\r
IA-1917,IA,Boyer Valley schools,IOWA_SCHOOL_DISTRICT,,0.02,,,,,,,https://revenue.iowa.gov/media/4382/download (2025 rates; 2026 not yet published)\r
IA-0846,IA,Brooklyn-Guernsey-Malcom schools,IOWA_SCHOOL_DISTRICT,,0.02,,,,,,,https://revenue.iowa.gov/media/4382/download (2025 rates; 2026 not yet published)\r
IA-0882,IA,Burlington schools,IOWA_SCHOOL_DISTRICT,,0.0,,,,,,,https://revenue.iowa.gov/media/4382/download (2025 rates; 2026 not yet published)\r
IA-0916,IA,CAL schools,IOWA_SCHOOL_DISTRICT,,0.11,,,,,,,https://revenue.iowa.gov/media/4382/download (2025 rates; 2026 not yet published)\r
IA-0914,IA,CAM schools,IOWA_SCHOOL_DISTRICT,,0.1,,,,,,,https://revenue.iowa.gov/media/4382/download (2025 rates; 2026 not yet published)\r
IA-0918,IA,Calamus-Wheatland schools,IOWA_SCHOOL_DISTRICT,,0.06,,,,,,,https://revenue.iowa.gov/media/4382/download (2025 rates; 2026 not yet published)\r
IA-0936,IA,Camanche schools,IOWA_SCHOOL_DISTRICT,,0.0,,,,,,,https://revenue.iowa.gov/media/4382/download (2025 rates; 2026 not yet published)\r
IA-0977,IA,Cardinal schools,IOWA_SCHOOL_DISTRICT,,0.07,,,,,,,https://revenue.iowa.gov/media/4382/download (2025 rates; 2026 not yet published)\r
IA-0981,IA,Carlisle schools,IOWA_SCHOOL_DISTRICT,,0.0,,,,,,,https://revenue.iowa.gov/media/4382/download (2025 rates; 2026 not yet published)\r
IA-0999,IA,Carroll schools,IOWA_SCHOOL_DISTRICT,,0.04,,,,,,,https://revenue.iowa.gov/media/4382/download (2025 rates; 2026 not yet published)\r
IA-1044,IA,Cedar Falls schools,IOWA_SCHOOL_DISTRICT,,0.01,,,,,,,https://revenue.iowa.gov/media/4382/download (2025 rates; 2026 not yet published)\r
IA-1053,IA,Cedar Rapids schools,IOWA_SCHOOL_DISTRICT,,0.05,,,,,,,https://revenue.iowa.gov/media/4382/download (2025 rates; 2026 not yet published)\r
IA-1062,IA,Center Point-Urbana schools,IOWA_SCHOOL_DISTRICT,,0.01,,,,,,,https://revenue.iowa.gov/media/4382/download (2025 rates; 2026 not yet published)\r
IA-1071,IA,Centerville schools,IOWA_SCHOOL_DISTRICT,,0.06,,,,,,,https://revenue.iowa.gov/media/4382/download (2025 rates; 2026 not yet published)\r
IA-1089,IA,Central City schools,IOWA_SCHOOL_DISTRICT,,0.01,,,,,,,https://revenue.iowa.gov/media/4382/download (2025 rates; 2026 not yet published)\r
IA-1080,IA,Central Clayton schools,IOWA_SCHOOL_DISTRICT,,0.01,,,,,,,https://revenue.iowa.gov/media/4382/download (2025 rates; 2026 not yet published)\r
IA-1082,IA,Central De Witt schools,IOWA_SCHOOL_DISTRICT,,0.07,,,,,,,https://revenue.iowa.gov/media/4382/download (2025 rates; 2026 not yet published)\r
IA-1093,IA,Central Decatur schools,IOWA_SCHOOL_DISTRICT,,0.07,,,,,,,https://revenue.iowa.gov/media/4382/download (2025 rates; 2026 not yet published)\r
IA-1079,IA,Central Lee schools,IOWA_SCHOOL_DISTRICT,,0.06,,,,,,,https://revenue.iowa.gov/media/4382/download (2025 rates; 2026 not yet published)\r
IA-1095,IA,Central Lyon schools,IOWA_SCHOOL_DISTRICT,,0.06,,,,,,,https://revenue.iowa.gov/media/4382/download (2025 rates; 2026 not yet published)\r
IA-4772,IA,Central Springs schools,IOWA_SCHOOL_DISTRICT,,0.16,,,,,,,https://revenue.iowa.gov/media/4382/download (2025 rates; 2026 not yet published)\r
IA-1107,IA,Chariton schools,IOWA_SCHOOL_DISTRICT,,0.05,,,,,,,https://revenue.iowa.gov/media/4382/download (2025 rates; 2026 not yet published)\r
IA-1116,IA,Charles City schools,IOWA_SCHOOL_DISTRICT,,0.08,,,,,,,https://revenue.iowa.gov/media/4382/download (2025 rates; 2026 not yet published)\r
IA-1134,IA,Charter Oak-Ute schools,IOWA_SCHOOL_DISTRICT,,0.02,,,,,,,https://revenue.iowa.gov/media/4382/download (2025 rates; 2026 not yet published)\r
IA-1152,IA,Cherokee schools,IOWA_SCHOOL_DISTRICT,,0.05,,,,,,,https://revenue.iowa.gov/media/4382/download (2025 rates; 2026 not yet published)\r
IA-1197,IA,Clarinda schools,IOWA_SCHOOL_DISTRICT,,0.08,,,,,,,https://revenue.iowa.gov/media/4382/download (2025 rates; 2026 not yet published)\r
IA-1206,IA,Clarion-Goldfield-Dows schools,IOWA_SCHOOL_DISTRICT,,0.08,,,,,,,https://revenue.iowa.gov/media/4382/download (2025 rates; 2026 not yet published)\r
IA-1211,IA,Clarke schools,IOWA_SCHOOL_DISTRICT,,0.1,,,,,,,https://revenue.iowa.gov/media/4382/download (2025 rates; 2026 not yet published)\r
IA-1215,IA,Clarksville schools,IOWA_SCHOOL_DISTRICT,,0.05,,,,,,,https://revenue.iowa.gov/media/4382/download (2025 rates; 2026 not yet published)\r
IA-1218,IA,Clay Central-Everly schools,IOWA_SCHOOL_DISTRICT,,0.01,,,,,,,https://revenue.iowa.gov/media/4382/download (2025 rates; 2026 not yet published)\r
IA-2763,IA,Clayton Ridge schools,IOWA_SCHOOL_DISTRICT,,0.0,,,,,,,https://revenue.iowa.gov/media/4382/download (2025 rates; 2026 not yet published)\r
IA-1221,IA,Clear Creek-Amana schools,IOWA_SCHOOL_DISTRICT,,0.05,,,,,,,https://revenue.iowa.gov/media/4382/download (2025 rates; 2026 not yet published)\r
IA-1233,IA,Clear Lake schools,IOWA_SCHOOL_DISTRICT,,0.05,,,,,,,https://revenue.iowa.gov/media/4382/download (2025 rates; 2026 not yet published)\r
IA-1278,IA,Clinton schools,IOWA_SCHOOL_DISTRICT,,0.04,,,,,,,https://revenue.iowa.gov/media/4382/download (2025 rates; 2026 not yet published)\r
IA-1332,IA,Colfax-Mingo schools,IOWA_SCHOOL_DISTRICT,,0.03,,,,,,,https://revenue.iowa.gov/media/4382/download (2025 rates; 2026 not yet published)\r
IA-1337,IA,College Community schools,IOWA_SCHOOL_DISTRICT,,0.0,,,,,,,https://revenue.iowa.gov/media/4382/download (2025 rates; 2026 not yet published)\r
IA-1350,IA,Collins-Maxwell schools,IOWA_SCHOOL_DISTRICT,,0.04,,,,,,,https://revenue.iowa.gov/media/4382/download (2025 rates; 2026 not yet published)\r
IA-1359,IA,Colo-Nesco schools,IOWA_SCHOOL_DISTRICT,,0.01,,,,,,,https://revenue.iowa.gov/media/4382/download (2025 rates; 2026 not yet published)\r
IA-1368,IA,Columbus schools,IOWA_SCHOOL_DISTRICT,,0.1,,,,,,,https://revenue.iowa.gov/media/4382/download (2025 rates; 2026 not yet published)\r
IA-1413,IA,Coon Rapids-Bayard schools,IOWA_SCHOOL_DISTRICT,,0.06,,,,,,,https://revenue.iowa.gov/media/4382/download (2025 rates; 2026 not yet published)\r
IA-1431,IA,Corning schools,IOWA_SCHOOL_DISTRICT,,0.03,,,,,,,https://revenue.iowa.gov/media/4382/download (2025 rates; 2026 not yet published)\r
IA-1476,IA,Council Bluffs schools,IOWA_SCHOOL_DISTRICT,,0.0,,,,,,,https://revenue.iowa.gov/media/4382/download (2025 rates; 2026 not yet published)\r
IA-1503,IA,Creston schools,IOWA_SCHOOL_DISTRICT,,0.08,,,,,,,https://revenue.iowa.gov/media/4382/download (2025 rates; 2026 not yet published)\r
IA-1576,IA,Dallas Center-Grimes schools,IOWA_SCHOOL_DISTRICT,,0.0,,,,,,,https://revenue.iowa.gov/media/4382/download (2025 rates; 2026 not yet published)\r
IA-1602,IA,Danville schools,IOWA_SCHOOL_DISTRICT,,0.07,,,,,,,https://revenue.iowa.gov/media/4382/download (2025 rates; 2026 not yet published)\r
IA-1611,IA,Davenport schools,IOWA_SCHOOL_DISTRICT,,0.0,,,,,,,https://revenue.iowa.gov/media/4382/download (2025 rates; 2026 not yet published)\r
IA-1619,IA,Davis County schools,IOWA_SCHOOL_DISTRICT,,0.08,,,,,,,https://revenue.iowa.gov/media/4382/download (2025 rates; 2026 not yet published)\r
IA-1638,IA,Decorah schools,IOWA_SCHOOL_DISTRICT,,0.07,,,,,,,https://revenue.iowa.gov/media/4382/download (2025 rates; 2026 not yet published)\r
IA-1675,IA,Delwood schools,IOWA_SCHOOL_DISTRICT,,0.09,,,,,,,https://revenue.iowa.gov/media/4382/download (2025 rates; 2026 not yet published)\r
IA-1701,IA,Denison schools,IOWA_SCHOOL_DISTRICT,,0.05,,,,,,,https://revenue.iowa.gov/media/4382/download (2025 rates; 2026 not yet published)\r
IA-1719,IA,Denver schools,IOWA_SCHOOL_DISTRICT,,0.04,,,,,,,https://revenue.iowa.gov/media/4382/download (2025 rates; 2026 not yet published)\r
IA-1737,IA,Des Moines schools,IOWA_SCHOOL_DISTRICT,,0.0,,,,,,,https://revenue.iowa.gov/media/4382/download (2025 rates; 2026 not yet published)\r
IA-1782,IA,Diagonal schools,IOWA_SCHOOL_DISTRICT,,0.08,,,,,,,https://revenue.iowa.gov/media/4382/download (2025 rates; 2026 not yet published)\r
IA-1791,IA,Dike-New Hartford schools,IOWA_SCHOOL_DISTRICT,,0.08,,,,,,,https://revenue.iowa.gov/media/4382/download (2025 rates; 2026 not yet published)\r
IA-1863,IA,Dubuque schools,IOWA_SCHOOL_DISTRICT,,0.0,,,,,,,https://revenue.iowa.gov/media/4382/download (2025 rates; 2026 not yet published)\r
IA-1908,IA,Dunkerton schools,IOWA_SCHOOL_DISTRICT,,0.01,,,,,,,https://revenue.iowa.gov/media/4382/download (2025 rates; 2026 not yet published)\r
IA-1926,IA,Durant schools,IOWA_SCHOOL_DISTRICT,,0.18,,,,,,,https://revenue.iowa.gov/media/4382/download (2025 rates; 2026 not yet published)\r
IA-1944,IA,Eagle Grove schools,IOWA_SCHOOL_DISTRICT,,0.01,,,,,,,https://revenue.iowa.gov/media/4382/download (2025 rates; 2026 not yet published)\r
IA-1953,IA,Earlham schools,IOWA_SCHOOL_DISTRICT,,0.0,,,,,,,https://revenue.iowa.gov/media/4382/download (2025 rates; 2026 not yet published)\r
IA-1963,IA,East Buchanan schools,IOWA_SCHOOL_DISTRICT,,0.1,,,,,,,https://revenue.iowa.gov/media/4382/download (2025 rates; 2026 not yet published)\r
IA-3582,IA,East Marshall schools,IOWA_SCHOOL_DISTRICT,,0.08,,,,,,,https://revenue.iowa.gov/media/4382/download (2025 rates; 2026 not yet published)\r
IA-3978,IA,East Mills schools,IOWA_SCHOOL_DISTRICT,,0.2,,,,,,,https://revenue.iowa.gov/media/4382/download (2025 rates; 2026 not yet published)\r
IA-6741,IA,East Sac County schools,IOWA_SCHOOL_DISTRICT,,0.01,,,,,,,https://revenue.iowa.gov/media/4382/download (2025 rates; 2026 not yet published)\r
IA-1970,IA,East Union schools,IOWA_SCHOOL_DISTRICT,,0.05,,,,,,,https://revenue.iowa.gov/media/4382/download (2025 rates; 2026 not yet published)\r
IA-1972,IA,Eastern Allamakee schools,IOWA_SCHOOL_DISTRICT,,0.06,,,,,,,https://revenue.iowa.gov/media/4382/download (2025 rates; 2026 not yet published)\r
IA-1965,IA,Easton Valley schools,IOWA_SCHOOL_DISTRICT,,0.04,,,,,,,https://revenue.iowa.gov/media/4382/download (2025 rates; 2026 not yet published)\r
IA-1989,IA,Edgewood-Colesburg schools,IOWA_SCHOOL_DISTRICT,,0.05,,,,,,,https://revenue.iowa.gov/media/4382/download (2025 rates; 2026 not yet published)\r
IA-2007,IA,Eldora-New Providence schools,IOWA_SCHOOL_DISTRICT,,0.02,,,,,,,https://revenue.iowa.gov/media/4382/download (2025 rates; 2026 not yet published)\r
IA-2088,IA,Emmetsburg schools,IOWA_SCHOOL_DISTRICT,,0.13,,,,,,,https://revenue.iowa.gov/media/4382/download (2025 rates; 2026 not yet published)\r
IA-2097,IA,English Valleys schools,IOWA_SCHOOL_DISTRICT,,0.08,,,,,,,https://revenue.iowa.gov/media/4382/download (2025 rates; 2026 not yet published)\r
IA-2113,IA,Essex schools,IOWA_SCHOOL_DISTRICT,,0.07,,,,,,,https://revenue.iowa.gov/media/4382/download (2025 rates; 2026 not yet published)\r
IA-2151,IA,Exira-Elk Horn-Kimballton schools,IOWA_SCHOOL_DISTRICT,,0.03,,,,,,,https://revenue.iowa.gov/media/4382/download (2025 rates; 2026 not yet published)\r
IA-2169,IA,Fairfield schools,IOWA_SCHOOL_DISTRICT,,0.01,,,,,,,https://revenue.iowa.gov/media/4382/download (2025 rates; 2026 not yet published)\r
IA-2295,IA,Forest City schools,IOWA_SCHOOL_DISTRICT,,0.12,,,,,,,https://revenue.iowa.gov/media/4382/download (2025 rates; 2026 not yet published)\r
IA-2313,IA,Fort Dodge schools,IOWA_SCHOOL_DISTRICT,,0.02,,,,,,,https://revenue.iowa.gov/media/4382/download (2025 rates; 2026 not yet published)\r
IA-2322,IA,Fort Madison schools,IOWA_SCHOOL_DISTRICT,,0.05,,,,,,,https://revenue.iowa.gov/media/4382/download (2025 rates; 2026 not yet published)\r
IA-2369,IA,Fremont-Mills schools,IOWA_SCHOOL_DISTRICT,,0.2,,,,,,,https://revenue.iowa.gov/media/4382/download (2025 rates; 2026 not yet published)\r
IA-2682,IA,GMG schools,IOWA_SCHOOL_DISTRICT,,0.1,,,,,,,https://revenue.iowa.gov/media/4382/download (2025 rates; 2026 not yet published)\r
IA-2376,IA,Galva-Holstein schools,IOWA_SCHOOL_DISTRICT,,0.1,,,,,,,https://revenue.iowa.gov/media/4382/download (2025 rates; 2026 not yet published)\r
IA-2403,IA,Garner-Hayfield-Ventura schools,IOWA_SCHOOL_DISTRICT,,0.08,,,,,,,https://revenue.iowa.gov/media/4382/download (2025 rates; 2026 not yet published)\r
IA-2457,IA,George-Little Rock schools,IOWA_SCHOOL_DISTRICT,,0.16,,,,,,,https://revenue.iowa.gov/media/4382/download (2025 rates; 2026 not yet published)\r
IA-2466,IA,Gilbert schools,IOWA_SCHOOL_DISTRICT,,0.0,,,,,,,https://revenue.iowa.gov/media/4382/download (2025 rates; 2026 not yet published)\r
IA-2493,IA,Gilmore City-Bradgate schools,IOWA_SCHOOL_DISTRICT,,0.1,,,,,,,https://revenue.iowa.gov/media/4382/download (2025 rates; 2026 not yet published)\r
IA-2502,IA,Gladbrook-Reinbeck schools,IOWA_SCHOOL_DISTRICT,,0.02,,,,,,,https://revenue.iowa.gov/media/4382/download (2025 rates; 2026 not yet published)\r
IA-2511,IA,Glenwood schools,IOWA_SCHOOL_DISTRICT,,0.1,,,,,,,https://revenue.iowa.gov/media/4382/download (2025 rates; 2026 not yet published)\r
IA-2520,IA,Glidden-Ralston schools,IOWA_SCHOOL_DISTRICT,,0.08,,,,,,,https://revenue.iowa.gov/media/4382/download (2025 rates; 2026 not yet published)\r
IA-2556,IA,Graettinger-Terril schools,IOWA_SCHOOL_DISTRICT,,0.05,,,,,,,https://revenue.iowa.gov/media/4382/download (2025 rates; 2026 not yet published)\r
IA-3195,IA,Greene County schools,IOWA_SCHOOL_DISTRICT,,0.1,,,,,,,https://revenue.iowa.gov/media/4382/download (2025 rates; 2026 not yet published)\r
IA-2709,IA,Grinnell-Newburg schools,IOWA_SCHOOL_DISTRICT,,0.02,,,,,,,https://revenue.iowa.gov/media/4382/download (2025 rates; 2026 not yet published)\r
IA-2718,IA,Griswold schools,IOWA_SCHOOL_DISTRICT,,0.01,,,,,,,https://revenue.iowa.gov/media/4382/download (2025 rates; 2026 not yet published)\r
IA-2727,IA,Grundy Center schools,IOWA_SCHOOL_DISTRICT,,0.06,,,,,,,https://revenue.iowa.gov/media/4382/download (2025 rates; 2026 not yet published)\r
IA-2754,IA,Guthrie Center schools,IOWA_SCHOOL_DISTRICT,,0.1,,,,,,,https://revenue.iowa.gov/media/4382/download (2025 rates; 2026 not yet published)\r
IA-2766,IA,HLV schools,IOWA_SCHOOL_DISTRICT,,0.1,,,,,,,https://revenue.iowa.gov/media/4382/download (2025 rates; 2026 not yet published)\r
IA-2772,IA,Hamburg schools,IOWA_SCHOOL_DISTRICT,,0.02,,,,,,,https://revenue.iowa.gov/media/4382/download (2025 rates; 2026 not yet published)\r
IA-2781,IA,Hampton-Dumont schools,IOWA_SCHOOL_DISTRICT,,0.03,,,,,,,https://revenue.iowa.gov/media/4382/download (2025 rates; 2026 not yet published)\r
IA-2826,IA,Harlan schools,IOWA_SCHOOL_DISTRICT,,0.07,,,,,,,https://revenue.iowa.gov/media/4382/download (2025 rates; 2026 not yet published)\r
IA-2846,IA,Harris-Lake Park schools,IOWA_SCHOOL_DISTRICT,,0.0,,,,,,,https://revenue.iowa.gov/media/4382/download (2025 rates; 2026 not yet published)\r
IA-2862,IA,Hartley-Melvin-Sanborn schools,IOWA_SCHOOL_DISTRICT,,0.02,,,,,,,https://revenue.iowa.gov/media/4382/download (2025 rates; 2026 not yet published)\r
IA-2977,IA,Highland schools,IOWA_SCHOOL_DISTRICT,,0.04,,,,,,,https://revenue.iowa.gov/media/4382/download (2025 rates; 2026 not yet published)\r
IA-2988,IA,Hinton schools,IOWA_SCHOOL_DISTRICT,,0.08,,,,,,,https://revenue.iowa.gov/media/4382/download (2025 rates; 2026 not yet published)\r
IA-3029,IA,Howard-Winneshiek schools,IOWA_SCHOOL_DISTRICT,,0.06,,,,,,,https://revenue.iowa.gov/media/4382/download (2025 rates; 2026 not yet published)\r
IA-3033,IA,Hubbard-Radcliffe schools,IOWA_SCHOOL_DISTRICT,,0.0,,,,,,,https://revenue.iowa.gov/media/4382/download (2025 rates; 2026 not yet published)\r
IA-3042,IA,Hudson schools,IOWA_SCHOOL_DISTRICT,,0.07,,,,,,,https://revenue.iowa.gov/media/4382/download (2025 rates; 2026 not yet published)\r
IA-3060,IA,Humboldt schools,IOWA_SCHOOL_DISTRICT,,0.02,,,,,,,https://revenue.iowa.gov/media/4382/download (2025 rates; 2026 not yet published)\r
IA-3168,IA,IKM-Manning schools,IOWA_SCHOOL_DISTRICT,,0.05,,,,,,,https://revenue.iowa.gov/media/4382/download (2025 rates; 2026 not yet published)\r
IA-3105,IA,Independence schools,IOWA_SCHOOL_DISTRICT,,0.05,,,,,,,https://revenue.iowa.gov/media/4382/download (2025 rates; 2026 not yet published)\r
IA-3114,IA,Indianola schools,IOWA_SCHOOL_DISTRICT,,0.05,,,,,,,https://revenue.iowa.gov/media/4382/download (2025 rates; 2026 not yet published)\r
IA-3119,IA,Interstate 35 schools,IOWA_SCHOOL_DISTRICT,,0.01,,,,,,,https://revenue.iowa.gov/media/4382/download (2025 rates; 2026 not yet published)\r
IA-3141,IA,Iowa City schools,IOWA_SCHOOL_DISTRICT,,0.04,,,,,,,https://revenue.iowa.gov/media/4382/download (2025 rates; 2026 not yet published)\r
IA-3150,IA,Iowa Falls schools,IOWA_SCHOOL_DISTRICT,,0.04,,,,,,,https://revenue.iowa.gov/media/4382/download (2025 rates; 2026 not yet published)\r
IA-3154,IA,Iowa Valley schools,IOWA_SCHOOL_DISTRICT,,0.12,,,,,,,https://revenue.iowa.gov/media/4382/download (2025 rates; 2026 not yet published)\r
IA-3186,IA,Janesville schools,IOWA_SCHOOL_DISTRICT,,0.06,,,,,,,https://revenue.iowa.gov/media/4382/download (2025 rates; 2026 not yet published)\r
IA-3204,IA,Jesup schools,IOWA_SCHOOL_DISTRICT,,0.0,,,,,,,https://revenue.iowa.gov/media/4382/download (2025 rates; 2026 not yet published)\r
IA-3231,IA,Johnston schools,IOWA_SCHOOL_DISTRICT,,0.0,,,,,,,https://revenue.iowa.gov/media/4382/download (2025 rates; 2026 not yet published)\r
IA-3312,IA,Keokuk schools,IOWA_SCHOOL_DISTRICT,,0.0,,,,,,,https://revenue.iowa.gov/media/4382/download (2025 rates; 2026 not yet published)\r
IA-3330,IA,Keota schools,IOWA_SCHOOL_DISTRICT,,0.03,,,,,,,https://revenue.iowa.gov/media/4382/download (2025 rates; 2026 not yet published)\r
IA-3348,IA,Kingsley-Pierson schools,IOWA_SCHOOL_DISTRICT,,0.02,,,,,,,https://revenue.iowa.gov/media/4382/download (2025 rates; 2026 not yet published)\r
IA-3375,IA,Knoxville schools,IOWA_SCHOOL_DISTRICT,,0.09,,,,,,,https://revenue.iowa.gov/media/4382/download (2025 rates; 2026 not yet published)\r
IA-3420,IA,Lake Mills schools,IOWA_SCHOOL_DISTRICT,,0.08,,,,,,,https://revenue.iowa.gov/media/4382/download (2025 rates; 2026 not yet published)\r
IA-3465,IA,Lamoni schools,IOWA_SCHOOL_DISTRICT,,0.04,,,,,,,https://revenue.iowa.gov/media/4382/download (2025 rates; 2026 not yet published)\r
IA-3537,IA,Laurens-Marathon schools,IOWA_SCHOOL_DISTRICT,,0.09,,,,,,,https://revenue.iowa.gov/media/4382/download (2025 rates; 2026 not yet published)\r
IA-3555,IA,Lawton-Bronson schools,IOWA_SCHOOL_DISTRICT,,0.01,,,,,,,https://revenue.iowa.gov/media/4382/download (2025 rates; 2026 not yet published)\r
IA-3600,IA,Le Mars schools,IOWA_SCHOOL_DISTRICT,,0.0,,,,,,,https://revenue.iowa.gov/media/4382/download (2025 rates; 2026 not yet published)\r
IA-3609,IA,Lenox schools,IOWA_SCHOOL_DISTRICT,,0.02,,,,,,,https://revenue.iowa.gov/media/4382/download (2025 rates; 2026 not yet published)\r
IA-3645,IA,Lewis Central schools,IOWA_SCHOOL_DISTRICT,,0.07,,,,,,,https://revenue.iowa.gov/media/4382/download (2025 rates; 2026 not yet published)\r
IA-3715,IA,Linn-Mar schools,IOWA_SCHOOL_DISTRICT,,0.0,,,,,,,https://revenue.iowa.gov/media/4382/download (2025 rates; 2026 not yet published)\r
IA-3744,IA,Lisbon schools,IOWA_SCHOOL_DISTRICT,,0.02,,,,,,,https://revenue.iowa.gov/media/4382/download (2025 rates; 2026 not yet published)\r
IA-3798,IA,Logan-Magnolia schools,IOWA_SCHOOL_DISTRICT,,0.08,,,,,,,https://revenue.iowa.gov/media/4382/download (2025 rates; 2026 not yet published)\r
IA-3816,IA,Lone Tree schools,IOWA_SCHOOL_DISTRICT,,0.02,,,,,,,https://revenue.iowa.gov/media/4382/download (2025 rates; 2026 not yet published)\r
IA-3841,IA,Louisa-Muscatine schools,IOWA_SCHOOL_DISTRICT,,0.1,,,,,,,https://revenue.iowa.gov/media/4382/download (2025 rates; 2026 not yet published)\r
IA-3906,IA,Lynnville-Sully schools,IOWA_SCHOOL_DISTRICT,,0.06,,,,,,,https://revenue.iowa.gov/media/4382/download (2025 rates; 2026 not yet published)\r
IA-4419,IA,MFL Mar Mac schools,IOWA_SCHOOL_DISTRICT,,0.1,,,,,,,https://revenue.iowa.gov/media/4382/download (2025 rates; 2026 not yet published)\r
IA-3942,IA,Madrid schools,IOWA_SCHOOL_DISTRICT,,0.07,,,,,,,https://revenue.iowa.gov/media/4382/download (2025 rates; 2026 not yet published)\r
IA-4023,IA,Manson-Northwest Webster schools,IOWA_SCHOOL_DISTRICT,,0.09,,,,,,,https://revenue.iowa.gov/media/4382/download (2025 rates; 2026 not yet published)\r
IA-4033,IA,Maple Valley-Anthon Oto schools,IOWA_SCHOOL_DISTRICT,,0.05,,,,,,,https://revenue.iowa.gov/media/4382/download (2025 rates; 2026 not yet published)\r
IA-4043,IA,Maquoketa Valley schools,IOWA_SCHOOL_DISTRICT,,0.0,,,,,,,https://revenue.iowa.gov/media/4382/download (2025 rates; 2026 not yet published)\r
IA-4041,IA,Maquoketa schools,IOWA_SCHOOL_DISTRICT,,0.08,,,,,,,https://revenue.iowa.gov/media/4382/download (2025 rates; 2026 not yet published)\r
IA-4086,IA,Marion schools,IOWA_SCHOOL_DISTRICT,,0.04,,,,,,,https://revenue.iowa.gov/media/4382/download (2025 rates; 2026 not yet published)\r
IA-4104,IA,Marshalltown schools,IOWA_SCHOOL_DISTRICT,,0.04,,,,,,,https://revenue.iowa.gov/media/4382/download (2025 rates; 2026 not yet published)\r
IA-4122,IA,Martensdale-St Marys schools,IOWA_SCHOOL_DISTRICT,,0.01,,,,,,,https://revenue.iowa.gov/media/4382/download (2025 rates; 2026 not yet published)\r
IA-4131,IA,Mason City schools,IOWA_SCHOOL_DISTRICT,,0.01,,,,,,,https://revenue.iowa.gov/media/4382/download (2025 rates; 2026 not yet published)\r
IA-4203,IA,Mediapolis schools,IOWA_SCHOOL_DISTRICT,,0.1,,,,,,,https://revenue.iowa.gov/media/4382/download (2025 rates; 2026 not yet published)\r
IA-4212,IA,Melcher-Dallas schools,IOWA_SCHOOL_DISTRICT,,0.05,,,,,,,https://revenue.iowa.gov/media/4382/download (2025 rates; 2026 not yet published)\r
IA-4271,IA,Mid-Prairie schools,IOWA_SCHOOL_DISTRICT,,0.08,,,,,,,https://revenue.iowa.gov/media/4382/download (2025 rates; 2026 not yet published)\r
IA-4269,IA,Midland schools,IOWA_SCHOOL_DISTRICT,,0.1,,,,,,,https://revenue.iowa.gov/media/4382/download (2025 rates; 2026 not yet published)\r
IA-4356,IA,Missouri Valley schools,IOWA_SCHOOL_DISTRICT,,0.04,,,,,,,https://revenue.iowa.gov/media/4382/download (2025 rates; 2026 not yet published)\r
IA-4149,IA,Moc-Floyd Valley schools,IOWA_SCHOOL_DISTRICT,,0.01,,,,,,,https://revenue.iowa.gov/media/4382/download (2025 rates; 2026 not yet published)\r
IA-4437,IA,Montezuma schools,IOWA_SCHOOL_DISTRICT,,0.01,,,,,,,https://revenue.iowa.gov/media/4382/download (2025 rates; 2026 not yet published)\r
IA-4446,IA,Monticello schools,IOWA_SCHOOL_DISTRICT,,0.07,,,,,,,https://revenue.iowa.gov/media/4382/download (2025 rates; 2026 not yet published)\r
IA-4491,IA,Moravia schools,IOWA_SCHOOL_DISTRICT,,0.04,,,,,,,https://revenue.iowa.gov/media/4382/download (2025 rates; 2026 not yet published)\r
IA-4505,IA,Mormon Trail schools,IOWA_SCHOOL_DISTRICT,,0.1,,,,,,,https://revenue.iowa.gov/media/4382/download (2025 rates; 2026 not yet published)\r
IA-4509,IA,Morning Sun schools,IOWA_SCHOOL_DISTRICT,,0.01,,,,,,,https://revenue.iowa.gov/media/4382/download (2025 rates; 2026 not yet published)\r
IA-4518,IA,Moulton-Udell schools,IOWA_SCHOOL_DISTRICT,,0.11,,,,,,,https://revenue.iowa.gov/media/4382/download (2025 rates; 2026 not yet published)\r
IA-4527,IA,Mount Ayr schools,IOWA_SCHOOL_DISTRICT,,0.05,,,,,,,https://revenue.iowa.gov/media/4382/download (2025 rates; 2026 not yet published)\r
IA-4536,IA,Mount Pleasant schools,IOWA_SCHOOL_DISTRICT,,0.05,,,,,,,https://revenue.iowa.gov/media/4382/download (2025 rates; 2026 not yet published)\r
IA-4554,IA,Mount Vernon schools,IOWA_SCHOOL_DISTRICT,,0.05,,,,,,,https://revenue.iowa.gov/media/4382/download (2025 rates; 2026 not yet published)\r
IA-4572,IA,Murray schools,IOWA_SCHOOL_DISTRICT,,0.01,,,,,,,https://revenue.iowa.gov/media/4382/download (2025 rates; 2026 not yet published)\r
IA-4581,IA,Muscatine schools,IOWA_SCHOOL_DISTRICT,,0.02,,,,,,,https://revenue.iowa.gov/media/4382/download (2025 rates; 2026 not yet published)\r
IA-4599,IA,Nashua-Plainfield schools,IOWA_SCHOOL_DISTRICT,,0.11,,,,,,,https://revenue.iowa.gov/media/4382/download (2025 rates; 2026 not yet published)\r
IA-4617,IA,Nevada schools,IOWA_SCHOOL_DISTRICT,,0.05,,,,,,,https://revenue.iowa.gov/media/4382/download (2025 rates; 2026 not yet published)\r
IA-4662,IA,New Hampton schools,IOWA_SCHOOL_DISTRICT,,0.07,,,,,,,https://revenue.iowa.gov/media/4382/download (2025 rates; 2026 not yet published)\r
IA-4689,IA,New London schools,IOWA_SCHOOL_DISTRICT,,0.11,,,,,,,https://revenue.iowa.gov/media/4382/download (2025 rates; 2026 not yet published)\r
IA-4644,IA,Newell-Fonda schools,IOWA_SCHOOL_DISTRICT,,0.14,,,,,,,https://revenue.iowa.gov/media/4382/download (2025 rates; 2026 not yet published)\r
IA-4725,IA,Newton schools,IOWA_SCHOOL_DISTRICT,,0.07,,,,,,,https://revenue.iowa.gov/media/4382/download (2025 rates; 2026 not yet published)\r
IA-2673,IA,Nodaway Valley schools,IOWA_SCHOOL_DISTRICT,,0.09,,,,,,,https://revenue.iowa.gov/media/4382/download (2025 rates; 2026 not yet published)\r
IA-0153,IA,North Butler schools,IOWA_SCHOOL_DISTRICT,,0.01,,,,,,,https://revenue.iowa.gov/media/4382/download (2025 rates; 2026 not yet published)\r
IA-3691,IA,North Cedar schools,IOWA_SCHOOL_DISTRICT,,0.1,,,,,,,https://revenue.iowa.gov/media/4382/download (2025 rates; 2026 not yet published)\r
IA-4774,IA,North Fayette Valley schools,IOWA_SCHOOL_DISTRICT,,0.09,,,,,,,https://revenue.iowa.gov/media/4382/download (2025 rates; 2026 not yet published)\r
IA-0873,IA,North Iowa schools,IOWA_SCHOOL_DISTRICT,,0.07,,,,,,,https://revenue.iowa.gov/media/4382/download (2025 rates; 2026 not yet published)\r
IA-4778,IA,North Kossuth schools,IOWA_SCHOOL_DISTRICT,,0.02,,,,,,,https://revenue.iowa.gov/media/4382/download (2025 rates; 2026 not yet published)\r
IA-4777,IA,North Linn schools,IOWA_SCHOOL_DISTRICT,,0.01,,,,,,,https://revenue.iowa.gov/media/4382/download (2025 rates; 2026 not yet published)\r
IA-4776,IA,North Mahaska schools,IOWA_SCHOOL_DISTRICT,,0.03,,,,,,,https://revenue.iowa.gov/media/4382/download (2025 rates; 2026 not yet published)\r
IA-4779,IA,North Polk schools,IOWA_SCHOOL_DISTRICT,,0.05,,,,,,,https://revenue.iowa.gov/media/4382/download (2025 rates; 2026 not yet published)\r
IA-4784,IA,North Scott schools,IOWA_SCHOOL_DISTRICT,,0.02,,,,,,,https://revenue.iowa.gov/media/4382/download (2025 rates; 2026 not yet published)\r
IA-4785,IA,North Tama schools,IOWA_SCHOOL_DISTRICT,,0.08,,,,,,,https://revenue.iowa.gov/media/4382/download (2025 rates; 2026 not yet published)\r
IA-0333,IA,North Union schools,IOWA_SCHOOL_DISTRICT,,0.04,,,,,,,https://revenue.iowa.gov/media/4382/download (2025 rates; 2026 not yet published)\r
IA-4773,IA,Northeast schools,IOWA_SCHOOL_DISTRICT,,0.11,,,,,,,https://revenue.iowa.gov/media/4382/download (2025 rates; 2026 not yet published)\r
IA-4788,IA,Northwood-Kensett schools,IOWA_SCHOOL_DISTRICT,,0.01,,,,,,,https://revenue.iowa.gov/media/4382/download (2025 rates; 2026 not yet published)\r
IA-4797,IA,Norwalk schools,IOWA_SCHOOL_DISTRICT,,0.0,,,,,,,https://revenue.iowa.gov/media/4382/download (2025 rates; 2026 not yet published)\r
IA-4869,IA,Oelwein schools,IOWA_SCHOOL_DISTRICT,,0.06,,,,,,,https://revenue.iowa.gov/media/4382/download (2025 rates; 2026 not yet published)\r
IA-4878,IA,Ogden schools,IOWA_SCHOOL_DISTRICT,,0.05,,,,,,,https://revenue.iowa.gov/media/4382/download (2025 rates; 2026 not yet published)\r
IA-4890,IA,Okoboji schools,IOWA_SCHOOL_DISTRICT,,0.01,,,,,,,https://revenue.iowa.gov/media/4382/download (2025 rates; 2026 not yet published)\r
IA-4905,IA,Olin schools,IOWA_SCHOOL_DISTRICT,,0.01,,,,,,,https://revenue.iowa.gov/media/4382/download (2025 rates; 2026 not yet published)\r
IA-4978,IA,Orient-Macksburg schools,IOWA_SCHOOL_DISTRICT,,0.01,,,,,,,https://revenue.iowa.gov/media/4382/download (2025 rates; 2026 not yet published)\r
IA-4995,IA,Osage schools,IOWA_SCHOOL_DISTRICT,,0.06,,,,,,,https://revenue.iowa.gov/media/4382/download (2025 rates; 2026 not yet published)\r
IA-5013,IA,Oskaloosa schools,IOWA_SCHOOL_DISTRICT,,0.05,,,,,,,https://revenue.iowa.gov/media/4382/download (2025 rates; 2026 not yet published)\r
IA-5049,IA,Ottumwa schools,IOWA_SCHOOL_DISTRICT,,0.06,,,,,,,https://revenue.iowa.gov/media/4382/download (2025 rates; 2026 not yet published)\r
IA-5319,IA,PCM schools,IOWA_SCHOOL_DISTRICT,,0.05,,,,,,,https://revenue.iowa.gov/media/4382/download (2025 rates; 2026 not yet published)\r
IA-5121,IA,Panorama schools,IOWA_SCHOOL_DISTRICT,,0.04,,,,,,,https://revenue.iowa.gov/media/4382/download (2025 rates; 2026 not yet published)\r
IA-5139,IA,Paton-Churdan schools,IOWA_SCHOOL_DISTRICT,,0.05,,,,,,,https://revenue.iowa.gov/media/4382/download (2025 rates; 2026 not yet published)\r
IA-5163,IA,Pekin schools,IOWA_SCHOOL_DISTRICT,,0.13,,,,,,,https://revenue.iowa.gov/media/4382/download (2025 rates; 2026 not yet published)\r
IA-5166,IA,Pella schools,IOWA_SCHOOL_DISTRICT,,0.04,,,,,,,https://revenue.iowa.gov/media/4382/download (2025 rates; 2026 not yet published)\r
IA-5184,IA,Perry schools,IOWA_SCHOOL_DISTRICT,,0.03,,,,,,,https://revenue.iowa.gov/media/4382/download (2025 rates; 2026 not yet published)\r
IA-5250,IA,Pleasant Valley schools,IOWA_SCHOOL_DISTRICT,,0.0,,,,,,,https://revenue.iowa.gov/media/4382/download (2025 rates; 2026 not yet published)\r
IA-5256,IA,Pleasantville schools,IOWA_SCHOOL_DISTRICT,,0.08,,,,,,,https://revenue.iowa.gov/media/4382/download (2025 rates; 2026 not yet published)\r
IA-5283,IA,Pocahontas Area schools,IOWA_SCHOOL_DISTRICT,,0.08,,,,,,,https://revenue.iowa.gov/media/4382/download (2025 rates; 2026 not yet published)\r
IA-5310,IA,Postville schools,IOWA_SCHOOL_DISTRICT,,0.2,,,,,,,https://revenue.iowa.gov/media/4382/download (2025 rates; 2026 not yet published)\r
IA-5463,IA,Red Oak schools,IOWA_SCHOOL_DISTRICT,,0.06,,,,,,,https://revenue.iowa.gov/media/4382/download (2025 rates; 2026 not yet published)\r
IA-5486,IA,Remsen-Union schools,IOWA_SCHOOL_DISTRICT,,0.01,,,,,,,https://revenue.iowa.gov/media/4382/download (2025 rates; 2026 not yet published)\r
IA-5508,IA,Riceville schools,IOWA_SCHOOL_DISTRICT,,0.04,,,,,,,https://revenue.iowa.gov/media/4382/download (2025 rates; 2026 not yet published)\r
IA-1975,IA,River Valley schools,IOWA_SCHOOL_DISTRICT,,0.11,,,,,,,https://revenue.iowa.gov/media/4382/download (2025 rates; 2026 not yet published)\r
IA-4824,IA,Riverside schools,IOWA_SCHOOL_DISTRICT,,0.09,,,,,,,https://revenue.iowa.gov/media/4382/download (2025 rates; 2026 not yet published)\r
IA-5607,IA,Rock Valley schools,IOWA_SCHOOL_DISTRICT,,0.0,,,,,,,https://revenue.iowa.gov/media/4382/download (2025 rates; 2026 not yet published)\r
IA-5643,IA,Roland-Story schools,IOWA_SCHOOL_DISTRICT,,0.09,,,,,,,https://revenue.iowa.gov/media/4382/download (2025 rates; 2026 not yet published)\r
IA-5724,IA,Ruthven-Ayrshire schools,IOWA_SCHOOL_DISTRICT,,0.07,,,,,,,https://revenue.iowa.gov/media/4382/download (2025 rates; 2026 not yet published)\r
IA-5805,IA,Saydel schools,IOWA_SCHOOL_DISTRICT,,0.0,,,,,,,https://revenue.iowa.gov/media/4382/download (2025 rates; 2026 not yet published)\r
IA-5823,IA,Schaller-Crestland schools,IOWA_SCHOOL_DISTRICT,,0.02,,,,,,,https://revenue.iowa.gov/media/4382/download (2025 rates; 2026 not yet published)\r
IA-5832,IA,Schleswig schools,IOWA_SCHOOL_DISTRICT,,0.05,,,,,,,https://revenue.iowa.gov/media/4382/download (2025 rates; 2026 not yet published)\r
IA-5877,IA,Sergeant Bluff-Luton schools,IOWA_SCHOOL_DISTRICT,,0.0,,,,,,,https://revenue.iowa.gov/media/4382/download (2025 rates; 2026 not yet published)\r
IA-5895,IA,Seymour schools,IOWA_SCHOOL_DISTRICT,,0.1,,,,,,,https://revenue.iowa.gov/media/4382/download (2025 rates; 2026 not yet published)\r
IA-5949,IA,Sheldon schools,IOWA_SCHOOL_DISTRICT,,0.07,,,,,,,https://revenue.iowa.gov/media/4382/download (2025 rates; 2026 not yet published)\r
IA-5976,IA,Shenandoah schools,IOWA_SCHOOL_DISTRICT,,0.16,,,,,,,https://revenue.iowa.gov/media/4382/download (2025 rates; 2026 not yet published)\r
IA-5994,IA,Sibley-Ocheyedan schools,IOWA_SCHOOL_DISTRICT,,0.1,,,,,,,https://revenue.iowa.gov/media/4382/download (2025 rates; 2026 not yet published)\r
IA-6003,IA,Sidney schools,IOWA_SCHOOL_DISTRICT,,0.19,,,,,,,https://revenue.iowa.gov/media/4382/download (2025 rates; 2026 not yet published)\r
IA-6012,IA,Sigourney schools,IOWA_SCHOOL_DISTRICT,,0.04,,,,,,,https://revenue.iowa.gov/media/4382/download (2025 rates; 2026 not yet published)\r
IA-6030,IA,Sioux Center schools,IOWA_SCHOOL_DISTRICT,,0.01,,,,,,,https://revenue.iowa.gov/media/4382/download (2025 rates; 2026 not yet published)\r
IA-6048,IA,Sioux Central schools,IOWA_SCHOOL_DISTRICT,,0.06,,,,,,,https://revenue.iowa.gov/media/4382/download (2025 rates; 2026 not yet published)\r
IA-6039,IA,Sioux City schools,IOWA_SCHOOL_DISTRICT,,0.04,,,,,,,https://revenue.iowa.gov/media/4382/download (2025 rates; 2026 not yet published)\r
IA-6093,IA,Solon schools,IOWA_SCHOOL_DISTRICT,,0.01,,,,,,,https://revenue.iowa.gov/media/4382/download (2025 rates; 2026 not yet published)\r
IA-6091,IA,South Central Calhoun schools,IOWA_SCHOOL_DISTRICT,,0.01,,,,,,,https://revenue.iowa.gov/media/4382/download (2025 rates; 2026 not yet published)\r
IA-6095,IA,South Hamilton schools,IOWA_SCHOOL_DISTRICT,,0.06,,,,,,,https://revenue.iowa.gov/media/4382/download (2025 rates; 2026 not yet published)\r
IA-5157,IA,South O'Brien schools,IOWA_SCHOOL_DISTRICT,,0.09,,,,,,,https://revenue.iowa.gov/media/4382/download (2025 rates; 2026 not yet published)\r
IA-6097,IA,South Page schools,IOWA_SCHOOL_DISTRICT,,0.12,,,,,,,https://revenue.iowa.gov/media/4382/download (2025 rates; 2026 not yet published)\r
IA-6098,IA,South Tama schools,IOWA_SCHOOL_DISTRICT,,0.08,,,,,,,https://revenue.iowa.gov/media/4382/download (2025 rates; 2026 not yet published)\r
IA-6100,IA,South Winneshiek schools,IOWA_SCHOOL_DISTRICT,,0.06,,,,,,,https://revenue.iowa.gov/media/4382/download (2025 rates; 2026 not yet published)\r
IA-6101,IA,Southeast Polk schools,IOWA_SCHOOL_DISTRICT,,0.05,,,,,,,https://revenue.iowa.gov/media/4382/download (2025 rates; 2026 not yet published)\r
IA-6096,IA,Southeast Valley schools,IOWA_SCHOOL_DISTRICT,,0.12,,,,,,,https://revenue.iowa.gov/media/4382/download (2025 rates; 2026 not yet published)\r
IA-6094,IA,Southeast Warren schools,IOWA_SCHOOL_DISTRICT,,0.05,,,,,,,https://revenue.iowa.gov/media/4382/download (2025 rates; 2026 not yet published)\r
IA-6102,IA,Spencer schools,IOWA_SCHOOL_DISTRICT,,0.04,,,,,,,https://revenue.iowa.gov/media/4382/download (2025 rates; 2026 not yet published)\r
IA-6120,IA,Spirit Lake schools,IOWA_SCHOOL_DISTRICT,,0.01,,,,,,,https://revenue.iowa.gov/media/4382/download (2025 rates; 2026 not yet published)\r
IA-6138,IA,Springville schools,IOWA_SCHOOL_DISTRICT,,0.02,,,,,,,https://revenue.iowa.gov/media/4382/download (2025 rates; 2026 not yet published)\r
IA-5751,IA,St Ansgar schools,IOWA_SCHOOL_DISTRICT,,0.07,,,,,,,https://revenue.iowa.gov/media/4382/download (2025 rates; 2026 not yet published)\r
IA-6165,IA,Stanton schools,IOWA_SCHOOL_DISTRICT,,0.02,,,,,,,https://revenue.iowa.gov/media/4382/download (2025 rates; 2026 not yet published)\r
IA-6175,IA,Starmont schools,IOWA_SCHOOL_DISTRICT,,0.02,,,,,,,https://revenue.iowa.gov/media/4382/download (2025 rates; 2026 not yet published)\r
IA-6219,IA,Storm Lake schools,IOWA_SCHOOL_DISTRICT,,0.08,,,,,,,https://revenue.iowa.gov/media/4382/download (2025 rates; 2026 not yet published)\r
IA-6246,IA,Stratford schools,IOWA_SCHOOL_DISTRICT,,0.04,,,,,,,https://revenue.iowa.gov/media/4382/download (2025 rates; 2026 not yet published)\r
IA-6273,IA,Sumner-Fredericksburg schools,IOWA_SCHOOL_DISTRICT,,0.1,,,,,,,https://revenue.iowa.gov/media/4382/download (2025 rates; 2026 not yet published)\r
IA-6408,IA,Tipton schools,IOWA_SCHOOL_DISTRICT,,0.16,,,,,,,https://revenue.iowa.gov/media/4382/download (2025 rates; 2026 not yet published)\r
IA-6453,IA,Treynor schools,IOWA_SCHOOL_DISTRICT,,0.04,,,,,,,https://revenue.iowa.gov/media/4382/download (2025 rates; 2026 not yet published)\r
IA-6460,IA,Tri-Center schools,IOWA_SCHOOL_DISTRICT,,0.01,,,,,,,https://revenue.iowa.gov/media/4382/download (2025 rates; 2026 not yet published)\r
IA-6462,IA,Tri-County schools,IOWA_SCHOOL_DISTRICT,,0.02,,,,,,,https://revenue.iowa.gov/media/4382/download (2025 rates; 2026 not yet published)\r
IA-6471,IA,Tripoli schools,IOWA_SCHOOL_DISTRICT,,0.07,,,,,,,https://revenue.iowa.gov/media/4382/download (2025 rates; 2026 not yet published)\r
IA-6509,IA,Turkey Valley schools,IOWA_SCHOOL_DISTRICT,,0.0,,,,,,,https://revenue.iowa.gov/media/4382/download (2025 rates; 2026 not yet published)\r
IA-6512,IA,Twin Cedars schools,IOWA_SCHOOL_DISTRICT,,0.05,,,,,,,https://revenue.iowa.gov/media/4382/download (2025 rates; 2026 not yet published)\r
IA-6516,IA,Twin Rivers schools,IOWA_SCHOOL_DISTRICT,,0.08,,,,,,,https://revenue.iowa.gov/media/4382/download (2025 rates; 2026 not yet published)\r
IA-6534,IA,Underwood schools,IOWA_SCHOOL_DISTRICT,,0.0,,,,,,,https://revenue.iowa.gov/media/4382/download (2025 rates; 2026 not yet published)\r
IA-1935,IA,Union schools,IOWA_SCHOOL_DISTRICT,,0.07,,,,,,,https://revenue.iowa.gov/media/4382/download (2025 rates; 2026 not yet published)\r
IA-6561,IA,United schools,IOWA_SCHOOL_DISTRICT,,0.01,,,,,,,https://revenue.iowa.gov/media/4382/download (2025 rates; 2026 not yet published)\r
IA-6579,IA,Urbandale schools,IOWA_SCHOOL_DISTRICT,,0.0,,,,,,,https://revenue.iowa.gov/media/4382/download (2025 rates; 2026 not yet published)\r
IA-6592,IA,Van Buren County schools,IOWA_SCHOOL_DISTRICT,,0.09,,,,,,,https://revenue.iowa.gov/media/4382/download (2025 rates; 2026 not yet published)\r
IA-6615,IA,Van Meter schools,IOWA_SCHOOL_DISTRICT,,0.03,,,,,,,https://revenue.iowa.gov/media/4382/download (2025 rates; 2026 not yet published)\r
IA-6651,IA,Villisca schools,IOWA_SCHOOL_DISTRICT,,0.05,,,,,,,https://revenue.iowa.gov/media/4382/download (2025 rates; 2026 not yet published)\r
IA-6660,IA,Vinton-Shellsburg schools,IOWA_SCHOOL_DISTRICT,,0.04,,,,,,,https://revenue.iowa.gov/media/4382/download (2025 rates; 2026 not yet published)\r
IA-6700,IA,Waco schools,IOWA_SCHOOL_DISTRICT,,0.0,,,,,,,https://revenue.iowa.gov/media/4382/download (2025 rates; 2026 not yet published)\r
IA-6759,IA,Wapello schools,IOWA_SCHOOL_DISTRICT,,0.1,,,,,,,https://revenue.iowa.gov/media/4382/download (2025 rates; 2026 not yet published)\r
IA-6762,IA,Wapsie Valley schools,IOWA_SCHOOL_DISTRICT,,0.18,,,,,,,https://revenue.iowa.gov/media/4382/download (2025 rates; 2026 not yet published)\r
IA-6768,IA,Washington schools,IOWA_SCHOOL_DISTRICT,,0.08,,,,,,,https://revenue.iowa.gov/media/4382/download (2025 rates; 2026 not yet published)\r
IA-6795,IA,Waterloo schools,IOWA_SCHOOL_DISTRICT,,0.0,,,,,,,https://revenue.iowa.gov/media/4382/download (2025 rates; 2026 not yet published)\r
IA-6822,IA,Waukee schools,IOWA_SCHOOL_DISTRICT,,0.0,,,,,,,https://revenue.iowa.gov/media/4382/download (2025 rates; 2026 not yet published)\r
IA-6840,IA,Waverly-Shell Rock schools,IOWA_SCHOOL_DISTRICT,,0.07,,,,,,,https://revenue.iowa.gov/media/4382/download (2025 rates; 2026 not yet published)\r
IA-6854,IA,Wayne schools,IOWA_SCHOOL_DISTRICT,,0.04,,,,,,,https://revenue.iowa.gov/media/4382/download (2025 rates; 2026 not yet published)\r
IA-6867,IA,Webster City schools,IOWA_SCHOOL_DISTRICT,,0.05,,,,,,,https://revenue.iowa.gov/media/4382/download (2025 rates; 2026 not yet published)\r
IA-6921,IA,West Bend-Mallard schools,IOWA_SCHOOL_DISTRICT,,0.0,,,,,,,https://revenue.iowa.gov/media/4382/download (2025 rates; 2026 not yet published)\r
IA-6930,IA,West Branch schools,IOWA_SCHOOL_DISTRICT,,0.02,,,,,,,https://revenue.iowa.gov/media/4382/download (2025 rates; 2026 not yet published)\r
IA-6937,IA,West Burlington schools,IOWA_SCHOOL_DISTRICT,,0.0,,,,,,,https://revenue.iowa.gov/media/4382/download (2025 rates; 2026 not yet published)\r
IA-6264,IA,West Central Valley schools,IOWA_SCHOOL_DISTRICT,,0.05,,,,,,,https://revenue.iowa.gov/media/4382/download (2025 rates; 2026 not yet published)\r
IA-6943,IA,West Central schools,IOWA_SCHOOL_DISTRICT,,0.02,,,,,,,https://revenue.iowa.gov/media/4382/download (2025 rates; 2026 not yet published)\r
IA-6950,IA,West Delaware Co schools,IOWA_SCHOOL_DISTRICT,,0.07,,,,,,,https://revenue.iowa.gov/media/4382/download (2025 rates; 2026 not yet published)\r
IA-6957,IA,West Des Moines schools,IOWA_SCHOOL_DISTRICT,,0.0,,,,,,,https://revenue.iowa.gov/media/4382/download (2025 rates; 2026 not yet published)\r
IA-5922,IA,West Fork schools,IOWA_SCHOOL_DISTRICT,,0.01,,,,,,,https://revenue.iowa.gov/media/4382/download (2025 rates; 2026 not yet published)\r
IA-0819,IA,West Hancock schools,IOWA_SCHOOL_DISTRICT,,0.1,,,,,,,https://revenue.iowa.gov/media/4382/download (2025 rates; 2026 not yet published)\r
IA-6969,IA,West Harrison schools,IOWA_SCHOOL_DISTRICT,,0.04,,,,,,,https://revenue.iowa.gov/media/4382/download (2025 rates; 2026 not yet published)\r
IA-6975,IA,West Liberty schools,IOWA_SCHOOL_DISTRICT,,0.02,,,,,,,https://revenue.iowa.gov/media/4382/download (2025 rates; 2026 not yet published)\r
IA-6983,IA,West Lyon schools,IOWA_SCHOOL_DISTRICT,,0.07,,,,,,,https://revenue.iowa.gov/media/4382/download (2025 rates; 2026 not yet published)\r
IA-6985,IA,West Marshall schools,IOWA_SCHOOL_DISTRICT,,0.07,,,,,,,https://revenue.iowa.gov/media/4382/download (2025 rates; 2026 not yet published)\r
IA-6987,IA,West Monona schools,IOWA_SCHOOL_DISTRICT,,0.04,,,,,,,https://revenue.iowa.gov/media/4382/download (2025 rates; 2026 not yet published)\r
IA-6990,IA,West Sioux schools,IOWA_SCHOOL_DISTRICT,,0.05,,,,,,,https://revenue.iowa.gov/media/4382/download (2025 rates; 2026 not yet published)\r
IA-6961,IA,Western Dubuque Co schools,IOWA_SCHOOL_DISTRICT,,0.05,,,,,,,https://revenue.iowa.gov/media/4382/download (2025 rates; 2026 not yet published)\r
IA-6992,IA,Westwood schools,IOWA_SCHOOL_DISTRICT,,0.05,,,,,,,https://revenue.iowa.gov/media/4382/download (2025 rates; 2026 not yet published)\r
IA-7002,IA,Whiting schools,IOWA_SCHOOL_DISTRICT,,0.05,,,,,,,https://revenue.iowa.gov/media/4382/download (2025 rates; 2026 not yet published)\r
IA-7029,IA,Williamsburg schools,IOWA_SCHOOL_DISTRICT,,0.07,,,,,,,https://revenue.iowa.gov/media/4382/download (2025 rates; 2026 not yet published)\r
IA-7038,IA,Wilton schools,IOWA_SCHOOL_DISTRICT,,0.05,,,,,,,https://revenue.iowa.gov/media/4382/download (2025 rates; 2026 not yet published)\r
IA-7047,IA,Winfield-Mt Union schools,IOWA_SCHOOL_DISTRICT,,0.12,,,,,,,https://revenue.iowa.gov/media/4382/download (2025 rates; 2026 not yet published)\r
IA-7056,IA,Winterset schools,IOWA_SCHOOL_DISTRICT,,0.04,,,,,,,https://revenue.iowa.gov/media/4382/download (2025 rates; 2026 not yet published)\r
IA-7092,IA,Woodbine schools,IOWA_SCHOOL_DISTRICT,,0.14,,,,,,,https://revenue.iowa.gov/media/4382/download (2025 rates; 2026 not yet published)\r
IA-7098,IA,Woodbury Central schools,IOWA_SCHOOL_DISTRICT,,0.04,,,,,,,https://revenue.iowa.gov/media/4382/download (2025 rates; 2026 not yet published)\r
IA-7110,IA,Woodward-Granger schools,IOWA_SCHOOL_DISTRICT,,0.01,,,,,,,https://revenue.iowa.gov/media/4382/download (2025 rates; 2026 not yet published)\r
IN-01,IN,Adams County,INDIANA_COUNTY,18001,0.016,0.016,,,,,,https://www.in.gov/dor/files/dn01.pdf\r
IN-02,IN,Allen County,INDIANA_COUNTY,18003,0.0159,0.0159,,,,,,https://www.in.gov/dor/files/dn01.pdf\r
IN-03,IN,Bartholomew County,INDIANA_COUNTY,18005,0.0175,0.0175,,,,,,https://www.in.gov/dor/files/dn01.pdf\r
IN-04,IN,Benton County,INDIANA_COUNTY,18007,0.0179,0.0179,,,,,,https://www.in.gov/dor/files/dn01.pdf\r
IN-05,IN,Blackford County,INDIANA_COUNTY,18009,0.025,0.025,,,,,,https://www.in.gov/dor/files/dn01.pdf\r
IN-06,IN,Boone County,INDIANA_COUNTY,18011,0.0171,0.0171,,,,,,https://www.in.gov/dor/files/dn01.pdf\r
IN-07,IN,Brown County,INDIANA_COUNTY,18013,0.025234,0.025234,,,,,,https://www.in.gov/dor/files/dn01.pdf\r
IN-08,IN,Carroll County,INDIANA_COUNTY,18015,0.024733,0.024733,,,,,,https://www.in.gov/dor/files/dn01.pdf\r
IN-09,IN,Cass County,INDIANA_COUNTY,18017,0.0295,0.0295,,,,,,https://www.in.gov/dor/files/dn01.pdf\r
IN-10,IN,Clark County,INDIANA_COUNTY,18019,0.02,0.02,,,,,,https://www.in.gov/dor/files/dn01.pdf\r
IN-11,IN,Clay County,INDIANA_COUNTY,18021,0.0235,0.0235,,,,,,https://www.in.gov/dor/files/dn01.pdf\r
IN-12,IN,Clinton County,INDIANA_COUNTY,18023,0.0265,0.0265,,,,,,https://www.in.gov/dor/files/dn01.pdf\r
IN-13,IN,Crawford County,INDIANA_COUNTY,18025,0.0165,0.0165,,,,,,https://www.in.gov/dor/files/dn01.pdf\r
IN-14,IN,Daviess County,INDIANA_COUNTY,18027,0.015,0.015,,,,,,https://www.in.gov/dor/files/dn01.pdf\r
IN-17,IN,DeKalb County,INDIANA_COUNTY,18033,0.0213,0.0213,,,,,,https://www.in.gov/dor/files/dn01.pdf\r
IN-15,IN,Dearborn County,INDIANA_COUNTY,18029,0.014,0.014,,,,,,https://www.in.gov/dor/files/dn01.pdf\r
IN-16,IN,Decatur County,INDIANA_COUNTY,18031,0.0245,0.0245,,,,,,https://www.in.gov/dor/files/dn01.pdf\r
IN-18,IN,Delaware County,INDIANA_COUNTY,18035,0.015,0.015,,,,,,https://www.in.gov/dor/files/dn01.pdf\r
IN-19,IN,Dubois County,INDIANA_COUNTY,18037,0.012,0.012,,,,,,https://www.in.gov/dor/files/dn01.pdf\r
IN-20,IN,Elkhart County,INDIANA_COUNTY,18039,0.02,0.02,,,,,,https://www.in.gov/dor/files/dn01.pdf\r
IN-21,IN,Fayette County,INDIANA_COUNTY,18041,0.0282,0.0282,,,,,,https://www.in.gov/dor/files/dn01.pdf\r
IN-22,IN,Floyd County,INDIANA_COUNTY,18043,0.0189,0.0189,,,,,,https://www.in.gov/dor/files/dn01.pdf\r
IN-23,IN,Fountain County,INDIANA_COUNTY,18045,0.021,0.021,,,,,,https://www.in.gov/dor/files/dn01.pdf\r
IN-24,IN,Franklin County,INDIANA_COUNTY,18047,0.017,0.017,,,,,,https://www.in.gov/dor/files/dn01.pdf\r
IN-25,IN,Fulton County,INDIANA_COUNTY,18049,0.0288,0.0288,,,,,,https://www.in.gov/dor/files/dn01.pdf\r
IN-26,IN,Gibson County,INDIANA_COUNTY,18051,0.013,0.013,,,,,,https://www.in.gov/dor/files/dn01.pdf\r
IN-27,IN,Grant County,INDIANA_COUNTY,18053,0.0275,0.0275,,,,,,https://www.in.gov/dor/files/dn01.pdf\r
IN-28,IN,Greene County,INDIANA_COUNTY,18055,0.0235,0.0235,,,,,,https://www.in.gov/dor/files/dn01.pdf\r
IN-29,IN,Hamilton County,INDIANA_COUNTY,18057,0.011,0.011,,,,,,https://www.in.gov/dor/files/dn01.pdf\r
IN-30,IN,Hancock County,INDIANA_COUNTY,18059,0.0194,0.0194,,,,,,https://www.in.gov/dor/files/dn01.pdf\r
IN-31,IN,Harrison County,INDIANA_COUNTY,18061,0.01,0.01,,,,,,https://www.in.gov/dor/files/dn01.pdf\r
IN-32,IN,Hendricks County,INDIANA_COUNTY,18063,0.017,0.017,,,,,,https://www.in.gov/dor/files/dn01.pdf\r
IN-33,IN,Henry County,INDIANA_COUNTY,18065,0.0202,0.0202,,,,,,https://www.in.gov/dor/files/dn01.pdf\r
IN-34,IN,Howard County,INDIANA_COUNTY,18067,0.0235,0.0235,,,,,,https://www.in.gov/dor/files/dn01.pdf\r
IN-35,IN,Huntington County,INDIANA_COUNTY,18069,0.0195,0.0195,,,,,,https://www.in.gov/dor/files/dn01.pdf\r
IN-36,IN,Jackson County,INDIANA_COUNTY,18071,0.021,0.021,,,,,,https://www.in.gov/dor/files/dn01.pdf\r
IN-37,IN,Jasper County,INDIANA_COUNTY,18073,0.02864,0.02864,,,,,,https://www.in.gov/dor/files/dn01.pdf\r
IN-38,IN,Jay County,INDIANA_COUNTY,18075,0.025,0.025,,,,,,https://www.in.gov/dor/files/dn01.pdf\r
IN-39,IN,Jefferson County,INDIANA_COUNTY,18077,0.0103,0.0103,,,,,,https://www.in.gov/dor/files/dn01.pdf\r
IN-40,IN,Jennings County,INDIANA_COUNTY,18079,0.025,0.025,,,,,,https://www.in.gov/dor/files/dn01.pdf\r
IN-41,IN,Johnson County,INDIANA_COUNTY,18081,0.014,0.014,,,,,,https://www.in.gov/dor/files/dn01.pdf\r
IN-42,IN,Knox County,INDIANA_COUNTY,18083,0.017,0.017,,,,,,https://www.in.gov/dor/files/dn01.pdf\r
IN-43,IN,Kosciusko County,INDIANA_COUNTY,18085,0.01,0.01,,,,,,https://www.in.gov/dor/files/dn01.pdf\r
IN-44,IN,LaGrange County,INDIANA_COUNTY,18087,0.0165,0.0165,,,,,,https://www.in.gov/dor/files/dn01.pdf\r
IN-46,IN,LaPorte County,INDIANA_COUNTY,18091,0.0145,0.0145,,,,,,https://www.in.gov/dor/files/dn01.pdf\r
IN-45,IN,Lake County,INDIANA_COUNTY,18089,0.015,0.015,,,,,,https://www.in.gov/dor/files/dn01.pdf\r
IN-47,IN,Lawrence County,INDIANA_COUNTY,18093,0.0175,0.0175,,,,,,https://www.in.gov/dor/files/dn01.pdf\r
IN-48,IN,Madison County,INDIANA_COUNTY,18095,0.0225,0.0225,,,,,,https://www.in.gov/dor/files/dn01.pdf\r
IN-49,IN,Marion County,INDIANA_COUNTY,18097,0.0202,0.0202,,,,,,https://www.in.gov/dor/files/dn01.pdf\r
IN-50,IN,Marshall County,INDIANA_COUNTY,18099,0.0125,0.0125,,,,,,https://www.in.gov/dor/files/dn01.pdf\r
IN-51,IN,Martin County,INDIANA_COUNTY,18101,0.025,0.025,,,,,,https://www.in.gov/dor/files/dn01.pdf\r
IN-52,IN,Miami County,INDIANA_COUNTY,18103,0.0254,0.0254,,,,,,https://www.in.gov/dor/files/dn01.pdf\r
IN-53,IN,Monroe County,INDIANA_COUNTY,18105,0.0214,0.0214,,,,,,https://www.in.gov/dor/files/dn01.pdf\r
IN-54,IN,Montgomery County,INDIANA_COUNTY,18107,0.0265,0.0265,,,,,,https://www.in.gov/dor/files/dn01.pdf\r
IN-55,IN,Morgan County,INDIANA_COUNTY,18109,0.0272,0.0272,,,,,,https://www.in.gov/dor/files/dn01.pdf\r
IN-56,IN,Newton County,INDIANA_COUNTY,18111,0.01,0.01,,,,,,https://www.in.gov/dor/files/dn01.pdf\r
IN-57,IN,Noble County,INDIANA_COUNTY,18113,0.0175,0.0175,,,,,,https://www.in.gov/dor/files/dn01.pdf\r
IN-58,IN,Ohio County,INDIANA_COUNTY,18115,0.02,0.02,,,,,,https://www.in.gov/dor/files/dn01.pdf\r
IN-59,IN,Orange County,INDIANA_COUNTY,18117,0.0175,0.0175,,,,,,https://www.in.gov/dor/files/dn01.pdf\r
IN-60,IN,Owen County,INDIANA_COUNTY,18119,0.025,0.025,,,,,,https://www.in.gov/dor/files/dn01.pdf\r
IN-61,IN,Parke County,INDIANA_COUNTY,18121,0.0265,0.0265,,,,,,https://www.in.gov/dor/files/dn01.pdf\r
IN-62,IN,Perry County,INDIANA_COUNTY,18123,0.014,0.014,,,,,,https://www.in.gov/dor/files/dn01.pdf\r
IN-63,IN,Pike County,INDIANA_COUNTY,18125,0.012,0.012,,,,,,https://www.in.gov/dor/files/dn01.pdf\r
IN-64,IN,Porter County,INDIANA_COUNTY,18127,0.005,0.005,,,,,,https://www.in.gov/dor/files/dn01.pdf\r
IN-65,IN,Posey County,INDIANA_COUNTY,18129,0.0145,0.0145,,,,,,https://www.in.gov/dor/files/dn01.pdf\r
IN-66,IN,Pulaski County,INDIANA_COUNTY,18131,0.0285,0.0285,,,,,,https://www.in.gov/dor/files/dn01.pdf\r
IN-67,IN,Putnam County,INDIANA_COUNTY,18133,0.023,0.023,,,,,,https://www.in.gov/dor/files/dn01.pdf\r
IN-68,IN,Randolph County,INDIANA_COUNTY,18135,0.03,0.03,,,,,,https://www.in.gov/dor/files/dn01.pdf\r
IN-69,IN,Ripley County,INDIANA_COUNTY,18137,0.0238,0.0238,,,,,,https://www.in.gov/dor/files/dn01.pdf\r
IN-70,IN,Rush County,INDIANA_COUNTY,18139,0.0215,0.0215,,,,,,https://www.in.gov/dor/files/dn01.pdf\r
IN-72,IN,Scott County,INDIANA_COUNTY,18143,0.0216,0.0216,,,,,,https://www.in.gov/dor/files/dn01.pdf\r
IN-73,IN,Shelby County,INDIANA_COUNTY,18145,0.017,0.017,,,,,,https://www.in.gov/dor/files/dn01.pdf\r
IN-74,IN,Spencer County,INDIANA_COUNTY,18147,0.008,0.008,,,,,,https://www.in.gov/dor/files/dn01.pdf\r
IN-71,IN,St. Joseph County,INDIANA_COUNTY,18141,0.0175,0.0175,,,,,,https://www.in.gov/dor/files/dn01.pdf\r
IN-75,IN,Starke County,INDIANA_COUNTY,18149,0.0171,0.0171,,,,,,https://www.in.gov/dor/files/dn01.pdf\r
IN-76,IN,Steuben County,INDIANA_COUNTY,18151,0.0199,0.0199,,,,,,https://www.in.gov/dor/files/dn01.pdf\r
IN-77,IN,Sullivan County,INDIANA_COUNTY,18153,0.017,0.017,,,,,,https://www.in.gov/dor/files/dn01.pdf\r
IN-78,IN,Switzerland County,INDIANA_COUNTY,18155,0.0145,0.0145,,,,,,https://www.in.gov/dor/files/dn01.pdf\r
IN-79,IN,Tippecanoe County,INDIANA_COUNTY,18157,0.0128,0.0128,,,,,,https://www.in.gov/dor/files/dn01.pdf\r
IN-80,IN,Tipton County,INDIANA_COUNTY,18159,0.026,0.026,,,,,,https://www.in.gov/dor/files/dn01.pdf\r
IN-81,IN,Union County,INDIANA_COUNTY,18161,0.0275,0.0275,,,,,,https://www.in.gov/dor/files/dn01.pdf\r
IN-82,IN,Vanderburgh County,INDIANA_COUNTY,18163,0.0125,0.0125,,,,,,https://www.in.gov/dor/files/dn01.pdf\r
IN-83,IN,Vermillion County,INDIANA_COUNTY,18165,0.015,0.015,,,,,,https://www.in.gov/dor/files/dn01.pdf\r
IN-84,IN,Vigo County,INDIANA_COUNTY,18167,0.02,0.02,,,,,,https://www.in.gov/dor/files/dn01.pdf\r
IN-85,IN,Wabash County,INDIANA_COUNTY,18169,0.029,0.029,,,,,,https://www.in.gov/dor/files/dn01.pdf\r
IN-86,IN,Warren County,INDIANA_COUNTY,18171,0.0212,0.0212,,,,,,https://www.in.gov/dor/files/dn01.pdf\r
IN-87,IN,Warrick County,INDIANA_COUNTY,18173,0.01,0.01,,,,,,https://www.in.gov/dor/files/dn01.pdf\r
IN-88,IN,Washington County,INDIANA_COUNTY,18175,0.02,0.02,,,,,,https://www.in.gov/dor/files/dn01.pdf\r
IN-89,IN,Wayne County,INDIANA_COUNTY,18177,0.0125,0.0125,,,,,,https://www.in.gov/dor/files/dn01.pdf\r
IN-90,IN,Wells County,INDIANA_COUNTY,18179,0.021,0.021,,,,,,https://www.in.gov/dor/files/dn01.pdf\r
IN-91,IN,White County,INDIANA_COUNTY,18181,0.0232,0.0232,,,,,,https://www.in.gov/dor/files/dn01.pdf\r
IN-92,IN,Whitley County,INDIANA_COUNTY,18183,0.016829,0.016829,,,,,,https://www.in.gov/dor/files/dn01.pdf\r
KY-LOUISVILLE,KY,Louisville Metro,OCCUPATIONAL,21111,0.022,0.0145,,,,,,"louisvilleky.gov Revenue Commission: 2.2% residents, 1.45% nonresidents"\r
MD-24001,MD,Allegany County,MARYLAND_COUNTY,24001,0.032,,,,,,,https://www.marylandcomptroller.gov/content/dam/mdcomp/md/state-payroll/memos/2026/2026-maryland-state-and-local-withholding-information.pdf\r
MD-24003,MD,Anne Arundel County,MARYLAND_COUNTY,24003,,,,,,,"SINGLE:0=0.027,50000=0.0294,400000=0.032|JOINT:0=0.027,75000=0.0294,480000=0.032|HEAD_OF_HOUSEHOLD:0=0.027,75000=0.0294,480000=0.032",https://www.marylandcomptroller.gov/content/dam/mdcomp/md/state-payroll/memos/2026/2026-maryland-state-and-local-withholding-information.pdf\r
MD-24510,MD,Baltimore City,MARYLAND_COUNTY,24510,0.032,,,,,,,https://www.marylandcomptroller.gov/content/dam/mdcomp/md/state-payroll/memos/2026/2026-maryland-state-and-local-withholding-information.pdf\r
MD-24005,MD,Baltimore County,MARYLAND_COUNTY,24005,0.032,,,,,,,https://www.marylandcomptroller.gov/content/dam/mdcomp/md/state-payroll/memos/2026/2026-maryland-state-and-local-withholding-information.pdf\r
MD-24009,MD,Calvert County,MARYLAND_COUNTY,24009,0.032,,,,,,,https://www.marylandcomptroller.gov/content/dam/mdcomp/md/state-payroll/memos/2026/2026-maryland-state-and-local-withholding-information.pdf\r
MD-24011,MD,Caroline County,MARYLAND_COUNTY,24011,0.032,,,,,,,https://www.marylandcomptroller.gov/content/dam/mdcomp/md/state-payroll/memos/2026/2026-maryland-state-and-local-withholding-information.pdf\r
MD-24013,MD,Carroll County,MARYLAND_COUNTY,24013,0.0303,,,,,,,https://www.marylandcomptroller.gov/content/dam/mdcomp/md/state-payroll/memos/2026/2026-maryland-state-and-local-withholding-information.pdf\r
MD-24015,MD,Cecil County,MARYLAND_COUNTY,24015,0.0274,,,,,,,https://www.marylandcomptroller.gov/content/dam/mdcomp/md/state-payroll/memos/2026/2026-maryland-state-and-local-withholding-information.pdf\r
MD-24017,MD,Charles County,MARYLAND_COUNTY,24017,0.0303,,,,,,,https://www.marylandcomptroller.gov/content/dam/mdcomp/md/state-payroll/memos/2026/2026-maryland-state-and-local-withholding-information.pdf\r
MD-24019,MD,Dorchester County,MARYLAND_COUNTY,24019,0.033,,,,,,,https://www.marylandcomptroller.gov/content/dam/mdcomp/md/state-payroll/memos/2026/2026-maryland-state-and-local-withholding-information.pdf\r
MD-24021,MD,Frederick County,MARYLAND_COUNTY,24021,,,,,,,"SINGLE:0=0.0225,25000=0.0275,50000=0.0296,150000=0.032|JOINT:0=0.0225,25000=0.0275,100000=0.0296,250000=0.032|HEAD_OF_HOUSEHOLD:0=0.0225,25000=0.0275,100000=0.0296,250000=0.032",https://www.marylandcomptroller.gov/content/dam/mdcomp/md/state-payroll/memos/2026/2026-maryland-state-and-local-withholding-information.pdf\r
MD-24023,MD,Garrett County,MARYLAND_COUNTY,24023,0.0265,,,,,,,https://www.marylandcomptroller.gov/content/dam/mdcomp/md/state-payroll/memos/2026/2026-maryland-state-and-local-withholding-information.pdf\r
MD-24025,MD,Harford County,MARYLAND_COUNTY,24025,0.0306,,,,,,,https://www.marylandcomptroller.gov/content/dam/mdcomp/md/state-payroll/memos/2026/2026-maryland-state-and-local-withholding-information.pdf\r
MD-24027,MD,Howard County,MARYLAND_COUNTY,24027,0.032,,,,,,,https://www.marylandcomptroller.gov/content/dam/mdcomp/md/state-payroll/memos/2026/2026-maryland-state-and-local-withholding-information.pdf\r
MD-24029,MD,Kent County,MARYLAND_COUNTY,24029,0.033,,,,,,,https://www.marylandcomptroller.gov/content/dam/mdcomp/md/state-payroll/memos/2026/2026-maryland-state-and-local-withholding-information.pdf\r
MD-24031,MD,Montgomery County,MARYLAND_COUNTY,24031,0.032,,,,,,,https://www.marylandcomptroller.gov/content/dam/mdcomp/md/state-payroll/memos/2026/2026-maryland-state-and-local-withholding-information.pdf\r
MD-24033,MD,Prince George's County,MARYLAND_COUNTY,24033,0.032,,,,,,,https://www.marylandcomptroller.gov/content/dam/mdcomp/md/state-payroll/memos/2026/2026-maryland-state-and-local-withholding-information.pdf\r
MD-24035,MD,Queen Anne's County,MARYLAND_COUNTY,24035,0.032,,,,,,,https://www.marylandcomptroller.gov/content/dam/mdcomp/md/state-payroll/memos/2026/2026-maryland-state-and-local-withholding-information.pdf\r
MD-24039,MD,Somerset County,MARYLAND_COUNTY,24039,0.032,,,,,,,https://www.marylandcomptroller.gov/content/dam/mdcomp/md/state-payroll/memos/2026/2026-maryland-state-and-local-withholding-information.pdf\r
MD-24037,MD,St. Mary's County,MARYLAND_COUNTY,24037,0.032,,,,,,,https://www.marylandcomptroller.gov/content/dam/mdcomp/md/state-payroll/memos/2026/2026-maryland-state-and-local-withholding-information.pdf\r
MD-24041,MD,Talbot County,MARYLAND_COUNTY,24041,0.024,,,,,,,https://www.marylandcomptroller.gov/content/dam/mdcomp/md/state-payroll/memos/2026/2026-maryland-state-and-local-withholding-information.pdf\r
MD-24043,MD,Washington County,MARYLAND_COUNTY,24043,0.0295,,,,,,,https://www.marylandcomptroller.gov/content/dam/mdcomp/md/state-payroll/memos/2026/2026-maryland-state-and-local-withholding-information.pdf\r
MD-24045,MD,Wicomico County,MARYLAND_COUNTY,24045,0.032,,,,,,,https://www.marylandcomptroller.gov/content/dam/mdcomp/md/state-payroll/memos/2026/2026-maryland-state-and-local-withholding-information.pdf\r
MD-24047,MD,Worcester County,MARYLAND_COUNTY,24047,0.0225,,,,,,,https://www.marylandcomptroller.gov/content/dam/mdcomp/md/state-payroll/memos/2026/2026-maryland-state-and-local-withholding-information.pdf\r
MI-Albion,MI,Albion,MICHIGAN_CITY,26025,0.01,0.005,,,600,,,https://www.grandrapidsmi.gov/departments/fiscal-services/income-tax/other-michigan-cities-with-income-tax/\r
MI-Battle-Creek,MI,Battle Creek,MICHIGAN_CITY,26025,0.01,0.005,,,750,,,https://www.grandrapidsmi.gov/departments/fiscal-services/income-tax/other-michigan-cities-with-income-tax/\r
MI-Benton-Harbor,MI,Benton Harbor,MICHIGAN_CITY,26021,0.01,0.005,,,750,,,https://www.grandrapidsmi.gov/departments/fiscal-services/income-tax/other-michigan-cities-with-income-tax/\r
MI-Big-Rapids,MI,Big Rapids,MICHIGAN_CITY,26107,0.01,0.005,,,600,,,https://www.grandrapidsmi.gov/departments/fiscal-services/income-tax/other-michigan-cities-with-income-tax/\r
MI-Detroit,MI,Detroit,MICHIGAN_CITY,26163,0.024,0.012,,,600,,,https://www.grandrapidsmi.gov/departments/fiscal-services/income-tax/other-michigan-cities-with-income-tax/\r
MI-East-Lansing,MI,East Lansing,MICHIGAN_CITY,26065,0.01,0.005,,,600,,,https://www.grandrapidsmi.gov/departments/fiscal-services/income-tax/other-michigan-cities-with-income-tax/\r
MI-Flint,MI,Flint,MICHIGAN_CITY,26049,0.01,0.005,,,600,,,https://www.grandrapidsmi.gov/departments/fiscal-services/income-tax/other-michigan-cities-with-income-tax/\r
MI-Grand-Rapids,MI,Grand Rapids,MICHIGAN_CITY,26081,0.015,0.0075,,,600,,,https://www.grandrapidsmi.gov/departments/fiscal-services/income-tax/other-michigan-cities-with-income-tax/\r
MI-Grayling,MI,Grayling,MICHIGAN_CITY,26039,0.01,0.005,,,3000,,,https://www.grandrapidsmi.gov/departments/fiscal-services/income-tax/other-michigan-cities-with-income-tax/\r
MI-Hamtramck,MI,Hamtramck,MICHIGAN_CITY,26163,0.01,0.005,,,600,,,https://www.grandrapidsmi.gov/departments/fiscal-services/income-tax/other-michigan-cities-with-income-tax/\r
MI-Highland-Park,MI,Highland Park,MICHIGAN_CITY,26163,0.02,0.01,,,600,,,https://www.grandrapidsmi.gov/departments/fiscal-services/income-tax/other-michigan-cities-with-income-tax/\r
MI-Hudson,MI,Hudson,MICHIGAN_CITY,26091,0.01,0.005,,,1000,,,https://www.grandrapidsmi.gov/departments/fiscal-services/income-tax/other-michigan-cities-with-income-tax/\r
MI-Ionia,MI,Ionia,MICHIGAN_CITY,26067,0.01,0.005,,,700,,,https://www.grandrapidsmi.gov/departments/fiscal-services/income-tax/other-michigan-cities-with-income-tax/\r
MI-Jackson,MI,Jackson,MICHIGAN_CITY,26075,0.01,0.005,,,600,,,https://www.grandrapidsmi.gov/departments/fiscal-services/income-tax/other-michigan-cities-with-income-tax/\r
MI-Lansing,MI,Lansing,MICHIGAN_CITY,26065,0.01,0.005,,,600,,,https://www.grandrapidsmi.gov/departments/fiscal-services/income-tax/other-michigan-cities-with-income-tax/\r
MI-Lapeer,MI,Lapeer,MICHIGAN_CITY,26087,0.01,0.005,,,600,,,https://www.grandrapidsmi.gov/departments/fiscal-services/income-tax/other-michigan-cities-with-income-tax/\r
MI-Muskegon,MI,Muskegon,MICHIGAN_CITY,26121,0.01,0.005,,,600,,,https://www.grandrapidsmi.gov/departments/fiscal-services/income-tax/other-michigan-cities-with-income-tax/\r
MI-Muskegon-Heights,MI,Muskegon Heights,MICHIGAN_CITY,26121,0.01,0.005,,,600,,,https://www.grandrapidsmi.gov/departments/fiscal-services/income-tax/other-michigan-cities-with-income-tax/\r
MI-Pontiac,MI,Pontiac,MICHIGAN_CITY,26125,0.01,0.005,,,600,,,https://www.grandrapidsmi.gov/departments/fiscal-services/income-tax/other-michigan-cities-with-income-tax/\r
MI-Port-Huron,MI,Port Huron,MICHIGAN_CITY,26147,0.01,0.005,,,600,,,https://www.grandrapidsmi.gov/departments/fiscal-services/income-tax/other-michigan-cities-with-income-tax/\r
MI-Portland,MI,Portland,MICHIGAN_CITY,26067,0.01,0.005,,,1000,,,https://www.grandrapidsmi.gov/departments/fiscal-services/income-tax/other-michigan-cities-with-income-tax/\r
MI-Saginaw,MI,Saginaw,MICHIGAN_CITY,26145,0.01,0.005,,,1000,,,https://www.grandrapidsmi.gov/departments/fiscal-services/income-tax/other-michigan-cities-with-income-tax/\r
MI-Springfield,MI,Springfield,MICHIGAN_CITY,26025,0.01,0.005,,,750,,,https://www.grandrapidsmi.gov/departments/fiscal-services/income-tax/other-michigan-cities-with-income-tax/\r
MI-Walker,MI,Walker,MICHIGAN_CITY,26081,0.01,0.005,,,600,,,https://www.grandrapidsmi.gov/departments/fiscal-services/income-tax/other-michigan-cities-with-income-tax/\r
MO-KANSAS-CITY,MO,Kansas City,EARNINGS,29095;29047;29165,0.01,0.01,,,,,,kcmo.gov earnings tax (Form RD-109): 1% residents and nonresidents working there\r
MO-ST-LOUIS,MO,St. Louis,EARNINGS,29510,0.01,0.01,,,,,,stlouis-mo.gov City Earnings Tax: 1% residents and nonresidents working there\r
NY-NYC,NY,New York City,NEW_YORK_CITY,36005;36047;36061;36081;36085,,,,,,,"SINGLE:0=0.03078,12000=0.03762,25000=0.03819,50000=0.03876|JOINT:0=0.03078,21600=0.03762,45000=0.03819,90000=0.03876|HEAD_OF_HOUSEHOLD:0=0.03078,14400=0.03762,30000=0.03819,60000=0.03876","NY Form IT-201-I (NYC tax rate schedules, unchanged since 2017)"\r
NY-YONKERS,NY,Yonkers,YONKERS,36119,0.1675,0.005,,,,,,"NY Publication NYS-50-T-Y (1/26): residents 16.75% of state tax, nonresidents 0.50% of wages"\r
OH-Akron,OH,Akron,OHIO_CITY,39153,0.025,0.025,1,0.025,,,,akronohio.gov Individual/Joint Filers\r
OH-Burton,OH,Burton,OHIO_CITY,,0.01,0.01,0.5,0.005,,,,https://www.ccaohio.gov/tax-rates\r
OH-Cincinnati,OH,Cincinnati,OHIO_CITY,39061,0.018,0.018,1,0.018,,,,cincinnati-oh.gov Income Tax FAQ\r
OH-Clayton,OH,Clayton,OHIO_CITY,,0.025,0.025,1.0,0.025,,,,https://www.ccaohio.gov/tax-rates\r
OH-Cleveland,OH,Cleveland,OHIO_CITY,39035,0.025,0.025,1.0,0.025,,,,https://www.ccaohio.gov/tax-rates\r
OH-Columbus,OH,Columbus,OHIO_CITY,39049,0.025,0.025,1,0.025,,,,columbus.gov General Income Tax Information\r
OH-Dalton,OH,Dalton,OHIO_CITY,,0.015,0.015,1.0,0.015,,,,https://www.ccaohio.gov/tax-rates\r
OH-Edon,OH,Edon,OHIO_CITY,,0.0175,0.0175,1.0,0.0175,,,,https://www.ccaohio.gov/tax-rates\r
OH-Elida,OH,Elida,OHIO_CITY,,0.0075,0.0075,0.0,0.0,,,,https://www.ccaohio.gov/tax-rates\r
OH-Geneva-on-the-Lake,OH,Geneva-on-the-Lake,OHIO_CITY,,0.015,0.015,1.0,0.01,,,,https://www.ccaohio.gov/tax-rates\r
OH-Grand-Rapids,OH,Grand Rapids,OHIO_CITY,,0.01,0.01,0.5,0.005,,,,https://www.ccaohio.gov/tax-rates\r
OH-Grand-River,OH,Grand River,OHIO_CITY,,0.02,0.02,1.0,0.02,,,,https://www.ccaohio.gov/tax-rates\r
OH-Highland-Hills,OH,Highland Hills,OHIO_CITY,39035,0.025,0.025,1.0,0.025,,,,https://www.ccaohio.gov/tax-rates\r
OH-Linndale,OH,Linndale,OHIO_CITY,39035,0.02,0.02,1.0,0.02,,,,https://www.ccaohio.gov/tax-rates\r
OH-Marble-Cliff,OH,Marble Cliff,OHIO_CITY,,0.02,0.02,1.0,0.02,,,,https://www.ccaohio.gov/tax-rates\r
OH-Mentor-on-the-Lake,OH,Mentor-on-the-Lake,OHIO_CITY,,0.02,0.02,1.0,0.02,,,,https://www.ccaohio.gov/tax-rates\r
OH-Montpelier,OH,Montpelier,OHIO_CITY,,0.018000000000000002,0.018000000000000002,1.0,0.018000000000000002,,,,https://www.ccaohio.gov/tax-rates\r
OH-Munroe-Falls,OH,Munroe Falls,OHIO_CITY,,0.0225,0.0225,1.0,0.0225,,,,https://www.ccaohio.gov/tax-rates\r
OH-New-Carlisle,OH,New Carlisle,OHIO_CITY,,0.015,0.015,0.0,0.0,,,,https://www.ccaohio.gov/tax-rates\r
OH-New-Madison,OH,New Madison,OHIO_CITY,,0.01,0.01,1.0,0.01,,,,https://www.ccaohio.gov/tax-rates\r
OH-New-Miami,OH,New Miami,OHIO_CITY,,0.0175,0.0175,1.0,0.0175,,,,https://www.ccaohio.gov/tax-rates\r
OH-New-Paris,OH,New Paris,OHIO_CITY,,0.01,0.01,1.0,0.005,,,,https://www.ccaohio.gov/tax-rates\r
OH-North-Baltimore,OH,North Baltimore,OHIO_CITY,,0.01,0.01,0.0,0.0,,,,https://www.ccaohio.gov/tax-rates\r
OH-North-Randall,OH,North Randall,OHIO_CITY,39035,0.0275,0.0275,1.0,0.0275,,,,https://www.ccaohio.gov/tax-rates\r
OH-Oakwood-Paulding-County-,OH,Oakwood (Paulding County),OHIO_CITY,,0.01,0.01,1.0,0.01,,,,https://www.ccaohio.gov/tax-rates\r
OH-Obetz,OH,Obetz,OHIO_CITY,,0.025,0.025,1.0,0.025,,,,https://www.ccaohio.gov/tax-rates\r
OH-Orwell,OH,Orwell,OHIO_CITY,,0.015,0.015,1.0,0.015,,,,https://www.ccaohio.gov/tax-rates\r
OH-Paulding,OH,Paulding,OHIO_CITY,,0.01,0.01,0.0,0.0,,,,https://www.ccaohio.gov/tax-rates\r
OH-Phillipsburg,OH,Phillipsburg,OHIO_CITY,,0.015,0.015,1.0,0.01,,,,https://www.ccaohio.gov/tax-rates\r
OH-Pitsburg,OH,Pitsburg,OHIO_CITY,,0.01,0.01,0.0,0.0,,,,https://www.ccaohio.gov/tax-rates\r
OH-Riverside,OH,Riverside,OHIO_CITY,,0.025,0.025,1.0,0.025,,,,https://www.ccaohio.gov/tax-rates\r
OH-Rock-Creek,OH,Rock Creek,OHIO_CITY,,0.01,0.01,1.0,0.01,,,,https://www.ccaohio.gov/tax-rates\r
OH-Russells-Point,OH,Russells Point,OHIO_CITY,,0.01,0.01,0.0,0.0,,,,https://www.ccaohio.gov/tax-rates\r
OH-Seville,OH,Seville,OHIO_CITY,,0.01,0.01,0.0,0.0,,,,https://www.ccaohio.gov/tax-rates\r
OH-Shreve,OH,Shreve,OHIO_CITY,,0.01,0.01,1.0,0.005,,,,https://www.ccaohio.gov/tax-rates\r
OH-Somerset,OH,Somerset,OHIO_CITY,,0.01,0.01,0.0,0.0,,,,https://www.ccaohio.gov/tax-rates\r
OH-South-Russell,OH,South Russell,OHIO_CITY,,0.0125,0.0125,0.75,0.009399999999999999,,,,https://www.ccaohio.gov/tax-rates\r
OH-Toledo,OH,Toledo,OHIO_CITY,39095,0.025,0.025,1,0.025,,,,toledo.oh.gov 2025 individual resident return\r
OH-Union,OH,Union,OHIO_CITY,,0.015,0.015,1.0,0.015,,,,https://www.ccaohio.gov/tax-rates\r
OH-West-Milton,OH,West Milton,OHIO_CITY,,0.015,0.015,0.0,0.0,,,,https://www.ccaohio.gov/tax-rates\r
OR-MULTNOMAH,OR,Multnomah County (Preschool for All),LIVE_OR_WORK_SURTAX,41051,,,,,,,"SINGLE:0=0,125000=0.015,250000=0.03|JOINT:0=0,200000=0.015,400000=0.03|HEAD_OF_HOUSEHOLD:0=0,200000=0.015,400000=0.03","portland.gov Revenue: 1.5% over $125,000/$200,000, plus 1.5% over $250,000/$400,000"\r
OR-METRO,OR,Portland Metro (Supportive Housing),LIVE_OR_WORK_SURTAX,41051;41067;41005,,,,,,,"SINGLE:0=0,128000=0.01|JOINT:0=0,205000=0.01|HEAD_OF_HOUSEHOLD:0=0,205000=0.01","portland.gov Revenue: 1% over $128,000 single, $205,000 joint (2026)"\r
PA-PHILADELPHIA,PA,Philadelphia,PENNSYLVANIA_EIT,42101,0.037375,0.034275,,,,,,"phila.gov Earnings Tax: 3.74%/3.43% to June 30, 2026, then 3.735%/3.425%; averaged for 2026"\r
PA-PITTSBURGH,PA,Pittsburgh,PENNSYLVANIA_EIT,42003,0.03,0.01,,,,52,,"pittsburghpa.gov tax descriptions: 3% residents (1% city, 2% schools), 1% nonresidents; $52 Local Services Tax over $12,000 of earnings"\r
`,e=`state,county,median_home_value,median_tax_paid,effective_rate_percent\r
AL,Autauga County,207200,627,0.28\r
AL,Baldwin County,316900,960,0.29\r
AL,Barbour County,112900,462,0.31\r
AL,Bibb County,145700,298,0.20\r
AL,Blount County,175200,523,0.27\r
AL,Bullock County,81700,332,0.32\r
AL,Butler County,99800,362,0.26\r
AL,Calhoun County,156600,653,0.33\r
AL,Chambers County,135800,523,0.29\r
AL,Cherokee County,179700,688,0.32\r
AL,Chilton County,161300,537,0.32\r
AL,Choctaw County,123400,207,0.18\r
AL,Clarke County,121700,396,0.28\r
AL,Clay County,156700,331,0.20\r
AL,Cleburne County,165600,486,0.24\r
AL,Coffee County,188600,677,0.30\r
AL,Colbert County,171000,678,0.30\r
AL,Conecuh County,105300,331,0.25\r
AL,Coosa County,115500,315,0.20\r
AL,Covington County,152100,397,0.20\r
AL,Crenshaw County,114000,369,0.28\r
AL,Cullman County,199100,516,0.21\r
AL,Dale County,143500,457,0.28\r
AL,Dallas County,94600,392,0.36\r
AL,DeKalb County,152700,496,0.24\r
AL,Elmore County,223900,610,0.25\r
AL,Escambia County,136500,530,0.27\r
AL,Etowah County,167100,645,0.32\r
AL,Fayette County,125900,355,0.21\r
AL,Franklin County,136000,433,0.33\r
AL,Geneva County,130700,447,0.24\r
AL,Greene County,81200,444,0.24\r
AL,Hale County,127600,406,0.19\r
AL,Henry County,161000,553,0.25\r
AL,Houston County,183300,562,0.29\r
AL,Jackson County,159500,480,0.25\r
AL,Jefferson County,240000,1409,0.58\r
AL,Lamar County,114000,274,0.24\r
AL,Lauderdale County,200300,757,0.32\r
AL,Lawrence County,172300,497,0.25\r
AL,Lee County,262200,1252,0.39\r
AL,Limestone County,281000,900,0.32\r
AL,Lowndes County,86300,337,0.31\r
AL,Macon County,102000,509,0.41\r
AL,Madison County,299200,1185,0.39\r
AL,Marengo County,107400,409,0.31\r
AL,Marion County,106600,301,0.24\r
AL,Marshall County,201500,733,0.30\r
AL,Mobile County,190700,888,0.43\r
AL,Monroe County,120600,381,0.21\r
AL,Montgomery County,171900,702,0.36\r
AL,Morgan County,212000,718,0.31\r
AL,Perry County,86400,281,0.23\r
AL,Pickens County,123900,364,0.21\r
AL,Pike County,157600,424,0.24\r
AL,Randolph County,181600,452,0.27\r
AL,Russell County,165700,629,0.38\r
AL,St. Clair County,226300,724,0.28\r
AL,Shelby County,326100,1423,0.42\r
AL,Sumter County,82600,359,0.28\r
AL,Talladega County,149200,544,0.29\r
AL,Tallapoosa County,158500,481,0.24\r
AL,Tuscaloosa County,248700,795,0.31\r
AL,Walker County,135900,356,0.23\r
AL,Washington County,159700,365,0.23\r
AL,Wilcox County,98800,319,0.25\r
AL,Winston County,118900,380,0.21\r
AK,Aleutians West Census Area,434700,3090,0.70\r
AK,Anchorage Municipality,395900,4982,1.17\r
AK,Bristol Bay Borough,245800,2045,0.44\r
AK,Chugach Census Area,346200,3379,0.91\r
AK,Copper River Census Area,292800,200,0.04\r
AK,Dillingham Census Area,159000,2738,0.46\r
AK,Fairbanks North Star Borough,298200,3550,1.11\r
AK,Haines Borough,293300,2445,0.69\r
AK,Hoonah-Angoon Census Area,262800,1136,0.03\r
AK,Juneau City and Borough,449300,4251,0.88\r
AK,Kenai Peninsula Borough,323200,2049,0.54\r
AK,Ketchikan Gateway Borough,393300,2619,0.66\r
AK,Kodiak Island Borough,412300,3569,0.70\r
AK,Kusilvak Census Area,84300,200,0.01\r
AK,Matanuska-Susitna Borough,346600,3685,0.90\r
AK,Nome Census Area,211200,3264,0.46\r
AK,North Slope Borough,218300,2305,0.49\r
AK,Petersburg Borough,315100,1896,0.55\r
AK,Prince of Wales-Hyder Census Area,225300,1139,0.09\r
AK,Sitka City and Borough,450300,2080,0.37\r
AK,Skagway Municipality,435400,1634,0.41\r
AK,Wrangell City and Borough,296400,1673,0.45\r
AK,Yakutat City and Borough,219400,1463,0.35\r
AK,Yukon-Koyukuk Census Area,98500,1109,0.06\r
AZ,Apache County,63700,572,0.21\r
AZ,Cochise County,218300,1310,0.61\r
AZ,Coconino County,448000,2051,0.39\r
AZ,Gila County,269400,1386,0.55\r
AZ,Graham County,212000,1013,0.47\r
AZ,Greenlee County,158600,518,0.28\r
AZ,La Paz County,135800,873,0.47\r
AZ,Maricopa County,452800,1983,0.44\r
AZ,Mohave County,281000,1238,0.43\r
AZ,Navajo County,201500,1195,0.39\r
AZ,Pima County,319700,2272,0.70\r
AZ,Pinal County,349000,1636,0.50\r
AZ,Santa Cruz County,233000,1415,0.62\r
AZ,Yavapai County,425200,1750,0.40\r
AZ,Yuma County,217800,1333,0.61\r
AR,Arkansas County,138100,745,0.56\r
AR,Ashley County,91900,554,0.53\r
AR,Baxter County,174600,799,0.47\r
AR,Benton County,323500,1823,0.57\r
AR,Boone County,188900,927,0.52\r
AR,Bradley County,94800,545,0.53\r
AR,Calhoun County,110700,515,0.39\r
AR,Carroll County,210400,1082,0.52\r
AR,Chicot County,89100,436,0.54\r
AR,Clark County,155000,871,0.46\r
AR,Clay County,94600,470,0.46\r
AR,Cleburne County,179800,815,0.47\r
AR,Cleveland County,137600,667,0.54\r
AR,Columbia County,152100,718,0.46\r
AR,Conway County,154100,862,0.54\r
AR,Craighead County,210400,1125,0.54\r
AR,Crawford County,182800,982,0.53\r
AR,Crittenden County,160200,987,0.67\r
AR,Cross County,117500,596,0.57\r
AR,Dallas County,97300,547,0.51\r
AR,Desha County,90900,493,0.59\r
AR,Drew County,140800,664,0.52\r
AR,Faulkner County,232700,1253,0.53\r
AR,Franklin County,130800,645,0.54\r
AR,Fulton County,113800,533,0.45\r
AR,Garland County,194300,933,0.48\r
AR,Grant County,161700,880,0.52\r
AR,Greene County,169300,819,0.46\r
AR,Hempstead County,105700,601,0.48\r
AR,Hot Spring County,151100,724,0.58\r
AR,Howard County,153900,639,0.46\r
AR,Independence County,142600,750,0.51\r
AR,Izard County,129100,731,0.51\r
AR,Jackson County,98300,559,0.50\r
AR,Jefferson County,113400,745,0.63\r
AR,Johnson County,135300,709,0.51\r
AR,Lafayette County,81000,494,0.39\r
AR,Lawrence County,98900,461,0.32\r
AR,Lee County,75300,349,0.24\r
AR,Lincoln County,108000,566,0.52\r
AR,Little River County,113500,566,0.47\r
AR,Logan County,139900,716,0.48\r
AR,Lonoke County,193600,1211,0.57\r
AR,Madison County,178100,736,0.32\r
AR,Marion County,163300,775,0.49\r
AR,Miller County,153900,934,0.57\r
AR,Mississippi County,122500,635,0.47\r
AR,Monroe County,88700,456,0.14\r
AR,Montgomery County,151900,479,0.32\r
AR,Nevada County,83300,434,0.45\r
AR,Newton County,169300,649,0.46\r
AR,Ouachita County,102100,525,0.33\r
AR,Perry County,130200,634,0.41\r
AR,Phillips County,78200,636,0.76\r
AR,Pike County,121600,713,0.60\r
AR,Poinsett County,103000,543,0.53\r
AR,Polk County,138400,565,0.35\r
AR,Pope County,170100,945,0.52\r
AR,Prairie County,96400,696,0.57\r
AR,Pulaski County,214700,1642,0.75\r
AR,Randolph County,130600,527,0.42\r
AR,St. Francis County,90900,425,0.48\r
AR,Saline County,221200,1367,0.59\r
AR,Scott County,115000,500,0.37\r
AR,Searcy County,110000,468,0.43\r
AR,Sebastian County,176200,1101,0.62\r
AR,Sevier County,117600,514,0.45\r
AR,Sharp County,105100,584,0.50\r
AR,Stone County,171600,548,0.35\r
AR,Union County,120900,685,0.57\r
AR,Van Buren County,135700,581,0.45\r
AR,Washington County,298400,1564,0.55\r
AR,White County,163600,754,0.47\r
AR,Woodruff County,106500,600,0.48\r
AR,Yell County,143600,640,0.38\r
CA,Alameda County,1090100,8474,0.76\r
CA,Alpine County,590200,4530,0.55\r
CA,Amador County,449800,3172,0.70\r
CA,Butte County,424700,2951,0.71\r
CA,Calaveras County,457200,3319,0.71\r
CA,Colusa County,393400,2426,0.67\r
CA,Contra Costa County,866800,7156,0.78\r
CA,Del Norte County,342000,2099,0.49\r
CA,El Dorado County,679900,4753,0.72\r
CA,Fresno County,388800,2861,0.76\r
CA,Glenn County,352400,2263,0.61\r
CA,Humboldt County,446900,2858,0.62\r
CA,Imperial County,309600,2394,0.83\r
CA,Inyo County,348700,2576,0.59\r
CA,Kern County,338300,2984,0.89\r
CA,Kings County,324300,2425,0.75\r
CA,Lake County,324300,2369,0.72\r
CA,Lassen County,265300,1923,0.80\r
CA,Los Angeles County,834200,5675,0.67\r
CA,Madera County,393200,2756,0.69\r
CA,Mariposa County,387900,2377,0.58\r
CA,Mendocino County,512200,3545,0.67\r
CA,Merced County,391800,2634,0.67\r
CA,Modoc County,224700,1561,0.68\r
CA,Mono County,639400,4177,0.70\r
CA,Monterey County,781000,4910,0.63\r
CA,Napa County,869500,5995,0.60\r
CA,Nevada County,621800,4694,0.73\r
CA,Orange County,962600,6330,0.64\r
CA,Placer County,688100,5812,0.79\r
CA,Plumas County,360200,2537,0.69\r
CA,Riverside County,557300,4348,0.83\r
CA,Sacramento County,534200,3921,0.76\r
CA,San Benito County,793400,6441,0.79\r
CA,San Bernardino County,505000,3538,0.73\r
CA,San Diego County,854700,5774,0.67\r
CA,San Francisco County,1394500,9862,0.72\r
CA,San Joaquin County,530700,3960,0.79\r
CA,San Luis Obispo County,824700,5636,0.64\r
CA,San Mateo County,1559600,9519,0.63\r
CA,Santa Barbara County,790700,5103,0.59\r
CA,Santa Cruz County,1027500,6538,0.60\r
CA,Shasta County,366400,2542,0.70\r
CA,Sierra County,331900,2279,0.62\r
CA,Siskiyou County,309500,1973,0.60\r
CA,Solano County,617700,4621,0.78\r
CA,Sonoma County,815500,5695,0.65\r
CA,Stanislaus County,450100,3216,0.73\r
CA,Sutter County,433500,3268,0.78\r
CA,Tehama County,339600,2118,0.65\r
CA,Trinity County,325800,1888,0.26\r
CA,Tulare County,330100,2318,0.69\r
CA,Tuolumne County,433200,2864,0.62\r
CA,Ventura County,822700,5574,0.69\r
CA,Yolo County,620700,4749,0.79\r
CA,Yuba County,412300,3071,0.77\r
CO,Adams County,484200,2962,0.66\r
CO,Alamosa County,239100,1024,0.45\r
CO,Arapahoe County,561200,2938,0.55\r
CO,Archuleta County,478100,1688,0.33\r
CO,Baca County,122900,545,0.40\r
CO,Bent County,146900,517,0.41\r
CO,Boulder County,756300,3998,0.52\r
CO,Broomfield County,664500,4007,0.66\r
CO,Chaffee County,665700,1901,0.29\r
CO,Cheyenne County,187500,887,0.41\r
CO,Clear Creek County,608500,2350,0.40\r
CO,Conejos County,193400,780,0.44\r
CO,Costilla County,184700,582,0.31\r
CO,Crowley County,116200,521,0.32\r
CO,Custer County,392100,1547,0.35\r
CO,Delta County,343200,1068,0.34\r
CO,Denver County,616000,2751,0.47\r
CO,Dolores County,247600,659,0.39\r
CO,Douglas County,713600,3947,0.57\r
CO,Eagle County,839500,3510,0.36\r
CO,Elbert County,709800,3214,0.47\r
CO,El Paso County,461000,1874,0.45\r
CO,Fremont County,324000,1175,0.36\r
CO,Garfield County,527800,2201,0.39\r
CO,Gilpin County,573900,1310,0.37\r
CO,Grand County,601500,2071,0.30\r
CO,Gunnison County,621800,1798,0.31\r
CO,Hinsdale County,437900,1359,0.36\r
CO,Huerfano County,247800,699,0.31\r
CO,Jackson County,239600,416,0.22\r
CO,Jefferson County,637600,3082,0.53\r
CO,Kiowa County,161500,939,0.63\r
CO,Kit Carson County,239500,1185,0.48\r
CO,Lake County,466100,1960,0.64\r
CO,La Plata County,591500,1552,0.27\r
CO,Larimer County,569100,2832,0.52\r
CO,Las Animas County,237600,535,0.27\r
CO,Lincoln County,246500,1092,0.46\r
CO,Logan County,245300,1132,0.45\r
CO,Mesa County,378600,1439,0.38\r
CO,Mineral County,430500,1500,0.33\r
CO,Moffat County,289500,1146,0.52\r
CO,Montezuma County,331400,958,0.29\r
CO,Montrose County,388400,1385,0.36\r
CO,Morgan County,338600,1751,0.52\r
CO,Otero County,168900,520,0.37\r
CO,Ouray County,739800,2050,0.24\r
CO,Park County,532100,1771,0.39\r
CO,Phillips County,258200,1456,0.50\r
CO,Pitkin County,1139100,4074,0.34\r
CO,Prowers County,160600,487,0.34\r
CO,Pueblo County,291300,1467,0.52\r
CO,Rio Blanco County,274400,917,0.33\r
CO,Rio Grande County,239500,925,0.44\r
CO,Routt County,854700,2736,0.28\r
CO,Saguache County,212600,690,0.43\r
CO,San Juan County,432500,1364,0.29\r
CO,San Miguel County,720700,1900,0.27\r
CO,Sedgwick County,149000,664,0.52\r
CO,Summit County,939900,2995,0.32\r
CO,Teller County,479900,1672,0.35\r
CO,Washington County,226200,874,0.42\r
CO,Weld County,471700,2440,0.55\r
CO,Yuma County,211700,1003,0.53\r
CT,Capitol Planning Region,323700,6454,1.91\r
CT,Greater Bridgeport Planning Region,428800,8670,1.65\r
CT,Lower Connecticut River Valley Planning Region,379700,6357,1.51\r
CT,Naugatuck Valley Planning Region,317700,5983,1.71\r
CT,Northeastern Connecticut Planning Region,307600,4375,1.37\r
CT,Northwest Hills Planning Region,335600,5593,1.35\r
CT,South Central Connecticut Planning Region,353100,6759,1.82\r
CT,Southeastern Connecticut Planning Region,323400,5228,1.56\r
CT,Western Connecticut Planning Region,652900,9295,1.17\r
DE,Kent County,316600,1363,0.43\r
DE,New Castle County,352200,2499,0.72\r
DE,Sussex County,382600,1222,0.31\r
DC,District of Columbia,737100,4312,0.60\r
FL,Alachua County,288800,2773,0.99\r
FL,Baker County,256700,1631,0.88\r
FL,Bay County,310500,1807,0.59\r
FL,Bradford County,212500,1164,0.54\r
FL,Brevard County,339600,2311,0.68\r
FL,Broward County,414600,3890,0.96\r
FL,Calhoun County,145300,734,0.59\r
FL,Charlotte County,328900,2785,0.84\r
FL,Citrus County,245500,1430,0.63\r
FL,Clay County,312500,2241,0.77\r
FL,Collier County,540700,3386,0.59\r
FL,Columbia County,194900,1434,0.73\r
FL,DeSoto County,174100,1447,0.72\r
FL,Dixie County,132000,813,0.60\r
FL,Duval County,303500,2264,0.75\r
FL,Escambia County,257200,1495,0.63\r
FL,Flagler County,364900,2789,0.76\r
FL,Franklin County,273300,1728,0.55\r
FL,Gadsden County,174900,927,0.53\r
FL,Gilchrist County,199900,1302,0.61\r
FL,Glades County,137000,1170,0.64\r
FL,Gulf County,250000,1578,0.47\r
FL,Hamilton County,111200,816,0.48\r
FL,Hardee County,153600,1264,0.66\r
FL,Hendry County,219200,1756,0.86\r
FL,Hernando County,276000,1858,0.71\r
FL,Highlands County,187900,1353,0.69\r
FL,Hillsborough County,371500,3010,0.84\r
FL,Holmes County,110200,600,0.44\r
FL,Indian River County,351500,2436,0.71\r
FL,Jackson County,120800,609,0.49\r
FL,Jefferson County,232600,1439,0.65\r
FL,Lafayette County,157200,863,0.60\r
FL,Lake County,318400,2433,0.77\r
FL,Lee County,362200,2858,0.78\r
FL,Leon County,301800,2397,0.77\r
FL,Levy County,190600,1201,0.65\r
FL,Liberty County,127300,1152,0.61\r
FL,Madison County,116200,965,0.64\r
FL,Manatee County,391400,3047,0.76\r
FL,Marion County,243100,1806,0.72\r
FL,Martin County,432200,3322,0.76\r
FL,Miami-Dade County,463000,3744,0.81\r
FL,Monroe County,780600,4129,0.53\r
FL,Nassau County,382800,2699,0.73\r
FL,Okaloosa County,351200,2011,0.59\r
FL,Okeechobee County,193000,1423,0.73\r
FL,Orange County,390100,2967,0.82\r
FL,Osceola County,353300,2700,0.76\r
FL,Palm Beach County,447300,3858,0.82\r
FL,Pasco County,300900,2206,0.82\r
FL,Pinellas County,355100,2474,0.74\r
FL,Polk County,266500,1933,0.73\r
FL,Putnam County,160300,1249,0.64\r
FL,St. Johns County,489200,3721,0.75\r
FL,St. Lucie County,347300,3241,0.95\r
FL,Santa Rosa County,329800,1891,0.60\r
FL,Sarasota County,411800,3106,0.72\r
FL,Seminole County,386900,2599,0.70\r
FL,Sumter County,385400,3014,0.74\r
FL,Suwannee County,171600,1213,0.67\r
FL,Taylor County,114600,750,0.65\r
FL,Union County,169500,980,0.53\r
FL,Volusia County,313000,2395,0.78\r
FL,Wakulla County,258300,1642,0.69\r
FL,Walton County,425100,1902,0.49\r
FL,Washington County,171000,792,0.46\r
GA,Appling County,76700,721,0.65\r
GA,Atkinson County,79000,625,0.78\r
GA,Bacon County,101400,1144,0.89\r
GA,Baker County,119500,1023,0.80\r
GA,Baldwin County,181900,1276,0.60\r
GA,Banks County,278100,1663,0.60\r
GA,Barrow County,294700,2307,0.80\r
GA,Bartow County,289000,2024,0.69\r
GA,Ben Hill County,112700,1210,0.90\r
GA,Berrien County,131600,1130,0.74\r
GA,Bibb County,174500,1801,0.98\r
GA,Bleckley County,149600,1423,0.96\r
GA,Brantley County,99600,1185,0.96\r
GA,Brooks County,139200,1583,0.88\r
GA,Bryan County,343200,2677,0.77\r
GA,Bulloch County,222500,1679,0.64\r
GA,Burke County,151600,1025,0.52\r
GA,Butts County,240600,1976,0.83\r
GA,Calhoun County,81000,903,0.76\r
GA,Camden County,261400,2305,0.82\r
GA,Candler County,159200,1721,0.96\r
GA,Carroll County,255100,1566,0.63\r
GA,Catoosa County,240900,1566,0.62\r
GA,Charlton County,142800,1088,0.66\r
GA,Chatham County,302700,2541,0.81\r
GA,Chattahoochee County,102700,856,0.67\r
GA,Chattooga County,115600,1022,0.71\r
GA,Cherokee County,435100,2985,0.69\r
GA,Clarke County,298900,2610,0.86\r
GA,Clay County,94400,937,1.00\r
GA,Clayton County,222300,1933,0.85\r
GA,Clinch County,84400,1101,1.07\r
GA,Cobb County,407200,2720,0.69\r
GA,Coffee County,128900,976,0.60\r
GA,Colquitt County,121400,1014,0.76\r
GA,Columbia County,305300,2515,0.82\r
GA,Cook County,157500,1221,0.74\r
GA,Coweta County,357500,2624,0.70\r
GA,Crawford County,164100,1421,0.84\r
GA,Crisp County,140200,1510,0.94\r
GA,Dade County,198500,1133,0.56\r
GA,Dawson County,406700,2430,0.61\r
GA,Decatur County,158800,1514,0.94\r
GA,DeKalb County,357800,3310,0.93\r
GA,Dodge County,118100,1030,0.73\r
GA,Dooly County,107400,1368,0.95\r
GA,Dougherty County,134400,1781,1.20\r
GA,Douglas County,296900,2212,0.80\r
GA,Early County,131300,1081,0.77\r
GA,Echols County,124100,1127,0.80\r
GA,Effingham County,276000,2495,0.89\r
GA,Elbert County,142000,1298,0.78\r
GA,Emanuel County,94700,884,0.78\r
GA,Evans County,138200,1405,0.94\r
GA,Fannin County,306600,1021,0.40\r
GA,Fayette County,436400,3285,0.78\r
GA,Floyd County,217900,1847,0.92\r
GA,Forsyth County,550400,4020,0.69\r
GA,Franklin County,179000,1288,0.65\r
GA,Fulton County,458800,4033,0.89\r
GA,Gilmer County,314000,1109,0.41\r
GA,Glascock County,123800,1273,0.81\r
GA,Glynn County,301300,1708,0.52\r
GA,Gordon County,222900,1537,0.66\r
GA,Grady County,152400,1386,0.92\r
GA,Greene County,394800,2425,0.55\r
GA,Gwinnett County,380900,3617,0.93\r
GA,Habersham County,238300,1403,0.57\r
GA,Hall County,350400,2571,0.69\r
GA,Hancock County,88600,967,0.94\r
GA,Haralson County,227500,1823,0.69\r
GA,Harris County,302800,2578,0.80\r
GA,Hart County,215100,1209,0.52\r
GA,Heard County,186800,1049,0.51\r
GA,Henry County,313900,2741,0.89\r
GA,Houston County,219800,1835,0.83\r
GA,Irwin County,105600,1132,0.76\r
GA,Jackson County,345000,3000,0.79\r
GA,Jasper County,243400,1959,0.81\r
GA,Jeff Davis County,118300,1093,0.65\r
GA,Jefferson County,105400,1009,0.89\r
GA,Jenkins County,92900,797,0.82\r
GA,Johnson County,94900,889,0.81\r
GA,Jones County,194500,1878,0.96\r
GA,Lamar County,216500,1864,0.93\r
GA,Lanier County,162300,1615,0.87\r
GA,Laurens County,154500,1021,0.53\r
GA,Lee County,231800,2250,0.93\r
GA,Liberty County,201500,2087,0.93\r
GA,Lincoln County,165900,1643,0.80\r
GA,Long County,218300,1903,0.71\r
GA,Lowndes County,215600,1750,0.76\r
GA,Lumpkin County,307900,1989,0.64\r
GA,McDuffie County,170200,1391,0.77\r
GA,McIntosh County,182700,1462,0.73\r
GA,Macon County,97300,954,1.11\r
GA,Madison County,219700,1677,0.74\r
GA,Marion County,154100,1090,0.64\r
GA,Meriwether County,168800,1445,0.81\r
GA,Miller County,124000,1595,1.15\r
GA,Mitchell County,106000,1402,1.08\r
GA,Monroe County,271200,1886,0.73\r
GA,Montgomery County,115500,1204,0.81\r
GA,Morgan County,342300,2425,0.72\r
GA,Murray County,180700,1225,0.43\r
GA,Muscogee County,193900,1660,0.85\r
GA,Newton County,265000,2348,0.85\r
GA,Oconee County,461600,3222,0.67\r
GA,Oglethorpe County,231600,1733,0.68\r
GA,Paulding County,326300,2619,0.82\r
GA,Peach County,207800,2117,0.78\r
GA,Pickens County,332700,1990,0.58\r
GA,Pierce County,153300,1266,0.77\r
GA,Pike County,305600,2668,0.84\r
GA,Polk County,187600,1413,0.73\r
GA,Pulaski County,157600,1463,0.91\r
GA,Putnam County,249300,1698,0.63\r
GA,Rabun County,295200,1651,0.49\r
GA,Randolph County,90200,964,0.95\r
GA,Richmond County,178500,1508,0.85\r
GA,Rockdale County,292900,2074,0.71\r
GA,Schley County,143900,1288,0.91\r
GA,Screven County,124300,1519,0.94\r
GA,Seminole County,121900,1486,0.99\r
GA,Spalding County,228700,2142,0.89\r
GA,Stephens County,175300,1424,0.71\r
GA,Stewart County,65100,994,0.93\r
GA,Sumter County,120200,1502,1.04\r
GA,Talbot County,117100,1356,0.83\r
GA,Taliaferro County,68900,902,0.80\r
GA,Tattnall County,140000,1260,0.67\r
GA,Taylor County,87700,838,0.75\r
GA,Telfair County,113300,1269,0.70\r
GA,Terrell County,118400,1227,0.97\r
GA,Thomas County,196700,1539,0.84\r
GA,Tift County,165200,1419,0.86\r
GA,Toombs County,137000,1235,0.82\r
GA,Towns County,316100,1084,0.35\r
GA,Treutlen County,100100,708,0.66\r
GA,Troup County,217200,2024,0.87\r
GA,Turner County,97300,1026,0.92\r
GA,Twiggs County,111300,807,0.35\r
GA,Union County,307400,1611,0.45\r
GA,Upson County,168700,1433,0.81\r
GA,Walker County,197100,1479,0.86\r
GA,Walton County,339500,2563,0.72\r
GA,Ware County,109500,1047,0.85\r
GA,Warren County,67100,730,0.78\r
GA,Washington County,112500,1127,0.85\r
GA,Wayne County,162800,1265,0.75\r
GA,Webster County,82600,925,0.77\r
GA,Wheeler County,88200,554,0.84\r
GA,White County,278900,1800,0.62\r
GA,Whitfield County,218000,1391,0.64\r
GA,Wilcox County,87600,795,0.94\r
GA,Wilkes County,122700,1292,0.87\r
GA,Wilkinson County,86300,775,0.87\r
GA,Worth County,104900,1185,0.98\r
HI,Hawaii County,519300,1459,0.35\r
HI,Honolulu County,897500,2553,0.31\r
HI,Kauai County,873200,1866,0.25\r
HI,Maui County,904700,1466,0.22\r
ID,Ada County,512300,2655,0.53\r
ID,Adams County,376500,1359,0.34\r
ID,Bannock County,300700,1920,0.67\r
ID,Bear Lake County,275000,1116,0.41\r
ID,Benewah County,293500,1443,0.43\r
ID,Bingham County,293300,1477,0.50\r
ID,Blaine County,735300,2778,0.38\r
ID,Boise County,476100,1611,0.38\r
ID,Bonner County,487900,1847,0.40\r
ID,Bonneville County,368800,1858,0.53\r
ID,Boundary County,410500,1595,0.33\r
ID,Butte County,217600,1061,0.53\r
ID,Camas County,304000,1132,0.35\r
ID,Canyon County,390000,2011,0.50\r
ID,Caribou County,241500,1341,0.53\r
ID,Cassia County,284600,1166,0.40\r
ID,Clark County,216900,713,0.31\r
ID,Clearwater County,268200,1443,0.51\r
ID,Custer County,381700,1112,0.42\r
ID,Elmore County,316500,1701,0.60\r
ID,Franklin County,372600,1482,0.38\r
ID,Fremont County,314200,1398,0.39\r
ID,Gem County,428700,1418,0.32\r
ID,Gooding County,250900,1279,0.43\r
ID,Idaho County,310200,995,0.32\r
ID,Jefferson County,408400,1824,0.47\r
ID,Jerome County,271800,1725,0.62\r
ID,Kootenai County,518700,2267,0.41\r
ID,Latah County,368600,2368,0.59\r
ID,Lemhi County,326100,1156,0.32\r
ID,Lewis County,225300,1341,0.55\r
ID,Lincoln County,255600,1092,0.42\r
ID,Madison County,414800,2001,0.54\r
ID,Minidoka County,262600,1261,0.51\r
ID,Nez Perce County,334700,2609,0.75\r
ID,Oneida County,272000,1207,0.46\r
ID,Owyhee County,359800,1432,0.39\r
ID,Payette County,341800,1357,0.45\r
ID,Power County,212900,1496,0.62\r
ID,Shoshone County,267400,1334,0.54\r
ID,Teton County,690500,2143,0.35\r
ID,Twin Falls County,337900,2066,0.61\r
ID,Valley County,657000,1964,0.34\r
ID,Washington County,278100,1371,0.47\r
IL,Adams County,162600,2573,1.52\r
IL,Alexander County,59800,1084,1.17\r
IL,Bond County,145700,2747,1.78\r
IL,Boone County,216900,4735,1.99\r
IL,Brown County,150300,2291,1.34\r
IL,Bureau County,126900,2548,1.70\r
IL,Calhoun County,190900,2644,1.08\r
IL,Carroll County,114500,2277,1.75\r
IL,Cass County,97100,1958,1.55\r
IL,Champaign County,211500,4353,2.04\r
IL,Christian County,115500,1891,1.49\r
IL,Clark County,132400,2064,1.39\r
IL,Clay County,97400,1392,1.22\r
IL,Clinton County,192400,3524,1.64\r
IL,Coles County,127400,2474,1.72\r
IL,Cook County,324500,6191,1.73\r
IL,Crawford County,121100,1806,1.36\r
IL,Cumberland County,126000,2004,1.26\r
IL,DeKalb County,243600,5974,2.24\r
IL,De Witt County,130300,2322,1.65\r
IL,Douglas County,150400,2554,1.64\r
IL,DuPage County,391400,8007,1.89\r
IL,Edgar County,97300,1409,1.33\r
IL,Edwards County,100000,1451,1.26\r
IL,Effingham County,189500,2823,1.37\r
IL,Fayette County,130700,1894,1.27\r
IL,Ford County,122000,2587,1.83\r
IL,Franklin County,89000,1394,1.18\r
IL,Fulton County,107200,2289,1.71\r
IL,Gallatin County,82900,1305,1.39\r
IL,Greene County,95200,1661,0.93\r
IL,Grundy County,271700,5420,1.86\r
IL,Hamilton County,113700,1512,1.22\r
IL,Hancock County,113800,2059,1.50\r
IL,Hardin County,103800,1001,0.83\r
IL,Henderson County,104400,1651,1.42\r
IL,Henry County,151600,3016,1.86\r
IL,Iroquois County,137800,2504,1.50\r
IL,Jackson County,137300,2526,1.84\r
IL,Jasper County,125500,2448,1.56\r
IL,Jefferson County,126000,2148,1.58\r
IL,Jersey County,171900,3020,1.58\r
IL,Jo Daviess County,209900,3613,1.49\r
IL,Johnson County,160500,1992,1.33\r
IL,Kane County,327000,7382,2.18\r
IL,Kankakee County,192600,4266,2.04\r
IL,Kendall County,322400,7651,2.28\r
IL,Knox County,111900,2190,1.81\r
IL,Lake County,345700,8923,2.26\r
IL,LaSalle County,161900,3418,1.90\r
IL,Lawrence County,99100,1174,0.90\r
IL,Lee County,154600,3048,1.77\r
IL,Livingston County,142200,2908,1.88\r
IL,Logan County,134400,2385,1.72\r
IL,McDonough County,107500,2285,1.82\r
IL,McHenry County,308100,7274,2.26\r
IL,McLean County,208400,4524,2.11\r
IL,Macon County,127300,2696,1.99\r
IL,Macoupin County,138200,2073,1.39\r
IL,Madison County,173000,3319,1.79\r
IL,Marion County,103000,1759,1.54\r
IL,Marshall County,142800,2766,1.70\r
IL,Mason County,103400,2162,1.80\r
IL,Massac County,121900,1704,1.30\r
IL,Menard County,185500,3190,1.66\r
IL,Mercer County,146700,2878,1.77\r
IL,Monroe County,282100,4588,1.46\r
IL,Montgomery County,112300,1887,1.32\r
IL,Morgan County,130800,2306,1.70\r
IL,Moultrie County,134000,2414,1.74\r
IL,Ogle County,189200,3889,1.81\r
IL,Peoria County,158500,3552,2.15\r
IL,Perry County,112600,1807,1.42\r
IL,Piatt County,180600,3265,1.66\r
IL,Pike County,101400,1556,1.42\r
IL,Pope County,143800,1477,0.99\r
IL,Pulaski County,85100,869,1.03\r
IL,Putnam County,172700,2705,1.46\r
IL,Randolph County,135100,1927,1.29\r
IL,Richland County,112000,1769,1.16\r
IL,Rock Island County,150400,3425,2.13\r
IL,St. Clair County,180300,3665,1.83\r
IL,Saline County,94300,1597,1.65\r
IL,Sangamon County,176300,3512,1.89\r
IL,Schuyler County,109700,1950,1.55\r
IL,Scott County,96400,1446,1.35\r
IL,Shelby County,137100,2063,1.34\r
IL,Stark County,104500,1768,1.62\r
IL,Stephenson County,134900,3240,2.09\r
IL,Tazewell County,167500,3536,1.98\r
IL,Union County,131700,1712,1.15\r
IL,Vermilion County,97200,1757,1.62\r
IL,Wabash County,104900,1475,1.30\r
IL,Warren County,105000,1903,1.28\r
IL,Washington County,155700,2908,1.58\r
IL,Wayne County,110700,1653,1.42\r
IL,White County,108100,1444,1.01\r
IL,Whiteside County,127100,2598,1.74\r
IL,Will County,319600,7173,2.10\r
IL,Williamson County,156400,2690,1.57\r
IL,Winnebago County,164500,3930,2.28\r
IL,Woodford County,197600,4215,1.90\r
IN,Adams County,178400,1373,0.70\r
IN,Allen County,214900,1689,0.77\r
IN,Bartholomew County,232800,1738,0.71\r
IN,Benton County,151000,1165,0.71\r
IN,Blackford County,107500,873,0.75\r
IN,Boone County,376200,2919,0.83\r
IN,Brown County,269100,1177,0.45\r
IN,Carroll County,180900,1015,0.57\r
IN,Cass County,133800,910,0.69\r
IN,Clark County,222900,1716,0.71\r
IN,Clay County,153000,627,0.48\r
IN,Clinton County,164100,980,0.64\r
IN,Crawford County,117700,880,0.63\r
IN,Daviess County,197200,1351,0.69\r
IN,Dearborn County,243400,1789,0.72\r
IN,Decatur County,199100,1230,0.57\r
IN,DeKalb County,194100,1205,0.61\r
IN,Delaware County,139400,1039,0.81\r
IN,Dubois County,230100,1514,0.71\r
IN,Elkhart County,210400,1717,0.82\r
IN,Fayette County,130700,949,0.62\r
IN,Floyd County,251000,1736,0.66\r
IN,Fountain County,143400,849,0.61\r
IN,Franklin County,249500,1479,0.55\r
IN,Fulton County,156500,844,0.59\r
IN,Gibson County,180000,1301,0.60\r
IN,Grant County,122300,884,0.67\r
IN,Greene County,153200,896,0.62\r
IN,Hamilton County,405500,3549,0.87\r
IN,Hancock County,274800,1806,0.68\r
IN,Harrison County,229600,1224,0.56\r
IN,Hendricks County,307600,2482,0.81\r
IN,Henry County,154400,1124,0.67\r
IN,Howard County,165000,1189,0.67\r
IN,Huntington County,161600,1148,0.68\r
IN,Jackson County,178300,881,0.53\r
IN,Jasper County,221500,1029,0.50\r
IN,Jay County,117500,707,0.60\r
IN,Jefferson County,194600,1252,0.64\r
IN,Jennings County,161500,971,0.61\r
IN,Johnson County,284600,2024,0.73\r
IN,Knox County,137700,933,0.74\r
IN,Kosciusko County,216000,1303,0.63\r
IN,LaGrange County,255900,1403,0.49\r
IN,Lake County,230600,2112,0.93\r
IN,LaPorte County,195500,1503,0.79\r
IN,Lawrence County,175000,1049,0.69\r
IN,Madison County,161300,1192,0.73\r
IN,Marion County,224000,2028,0.89\r
IN,Marshall County,204900,1362,0.67\r
IN,Martin County,159400,865,0.55\r
IN,Miami County,126200,756,0.48\r
IN,Monroe County,285200,2036,0.74\r
IN,Montgomery County,171800,1116,0.64\r
IN,Morgan County,237600,1174,0.51\r
IN,Newton County,171500,1323,0.79\r
IN,Noble County,196800,1310,0.66\r
IN,Ohio County,213100,1305,0.68\r
IN,Orange County,158700,917,0.73\r
IN,Owen County,172400,1145,0.64\r
IN,Parke County,151200,735,0.46\r
IN,Perry County,163400,1106,0.63\r
IN,Pike County,154900,1206,0.77\r
IN,Porter County,281500,2326,0.81\r
IN,Posey County,222900,1384,0.52\r
IN,Pulaski County,156400,708,0.56\r
IN,Putnam County,218900,1042,0.45\r
IN,Randolph County,113400,900,0.76\r
IN,Ripley County,222500,1250,0.58\r
IN,Rush County,166800,1079,0.60\r
IN,St. Joseph County,192800,1665,0.85\r
IN,Scott County,158400,1025,0.65\r
IN,Shelby County,212400,1412,0.67\r
IN,Spencer County,185200,1147,0.60\r
IN,Starke County,157700,967,0.65\r
IN,Steuben County,216200,1242,0.54\r
IN,Sullivan County,131100,799,0.62\r
IN,Switzerland County,175800,793,0.45\r
IN,Tippecanoe County,239300,1474,0.67\r
IN,Tipton County,174600,1139,0.63\r
IN,Union County,173500,1116,0.71\r
IN,Vanderburgh County,184000,1474,0.81\r
IN,Vermillion County,113100,781,0.79\r
IN,Vigo County,148500,1313,0.82\r
IN,Wabash County,157200,813,0.51\r
IN,Warren County,182500,914,0.55\r
IN,Warrick County,242500,1631,0.68\r
IN,Washington County,172200,1091,0.59\r
IN,Wayne County,140200,1137,0.77\r
IN,Wells County,197600,1065,0.49\r
IN,White County,175900,953,0.56\r
IN,Whitley County,219400,1537,0.72\r
IA,Adair County,160400,2050,1.15\r
IA,Adams County,131600,1661,0.95\r
IA,Allamakee County,172300,2190,0.94\r
IA,Appanoose County,124200,1667,1.15\r
IA,Audubon County,121900,1634,0.86\r
IA,Benton County,208200,2727,1.23\r
IA,Black Hawk County,188900,2842,1.33\r
IA,Boone County,212400,2910,1.29\r
IA,Bremer County,219600,2824,1.23\r
IA,Buchanan County,176000,2390,1.22\r
IA,Buena Vista County,159500,1931,1.36\r
IA,Butler County,165400,2226,1.25\r
IA,Calhoun County,118800,1567,1.11\r
IA,Carroll County,176000,1916,1.22\r
IA,Cass County,150300,2019,1.40\r
IA,Cedar County,211300,2568,1.08\r
IA,Cerro Gordo County,166400,2410,1.27\r
IA,Cherokee County,158700,1569,0.96\r
IA,Chickasaw County,182600,1863,1.00\r
IA,Clarke County,161100,2578,1.23\r
IA,Clay County,178600,2050,0.93\r
IA,Clayton County,168500,2181,0.98\r
IA,Clinton County,160600,2461,1.34\r
IA,Crawford County,153700,1973,1.28\r
IA,Dallas County,355600,5001,1.37\r
IA,Davis County,161900,2269,1.51\r
IA,Decatur County,113900,1831,1.33\r
IA,Delaware County,177900,2382,1.16\r
IA,Des Moines County,136500,2058,1.36\r
IA,Dickinson County,270700,2503,0.78\r
IA,Dubuque County,237300,2919,1.15\r
IA,Emmet County,114100,1680,1.18\r
IA,Fayette County,136800,1782,1.29\r
IA,Floyd County,143500,1929,1.15\r
IA,Franklin County,124100,1633,1.20\r
IA,Fremont County,154400,1868,1.01\r
IA,Greene County,155400,1783,1.23\r
IA,Grundy County,198800,2273,1.18\r
IA,Guthrie County,180100,2199,1.16\r
IA,Hamilton County,156400,1977,1.17\r
IA,Hancock County,141400,1673,1.18\r
IA,Hardin County,122500,1683,1.25\r
IA,Harrison County,176000,2325,1.19\r
IA,Henry County,164300,2559,1.43\r
IA,Howard County,147800,1853,1.17\r
IA,Humboldt County,155800,2011,1.34\r
IA,Ida County,108900,1260,0.95\r
IA,Iowa County,193900,2629,1.19\r
IA,Jackson County,175000,2159,0.94\r
IA,Jasper County,186300,2633,1.24\r
IA,Jefferson County,163400,2311,1.35\r
IA,Johnson County,308600,4681,1.40\r
IA,Jones County,184800,2450,1.16\r
IA,Keokuk County,118700,1494,1.13\r
IA,Kossuth County,148300,1490,1.06\r
IA,Lee County,141400,1955,1.28\r
IA,Linn County,214300,3547,1.47\r
IA,Louisa County,150100,1751,1.08\r
IA,Lucas County,120200,1645,1.00\r
IA,Lyon County,230000,1995,0.86\r
IA,Madison County,245100,3624,1.25\r
IA,Mahaska County,157800,2077,1.26\r
IA,Marion County,233000,2848,1.17\r
IA,Marshall County,145500,2067,1.29\r
IA,Mills County,237800,3494,1.13\r
IA,Mitchell County,175100,1919,0.99\r
IA,Monona County,142900,1467,1.06\r
IA,Monroe County,156300,2149,1.39\r
IA,Montgomery County,121400,2007,1.33\r
IA,Muscatine County,182100,2732,1.32\r
IA,O'Brien County,173100,1701,1.03\r
IA,Osceola County,122600,1387,0.95\r
IA,Page County,125300,1764,1.20\r
IA,Palo Alto County,123200,1474,1.06\r
IA,Plymouth County,228900,2455,0.99\r
IA,Pocahontas County,98100,1111,1.06\r
IA,Polk County,262100,4396,1.57\r
IA,Pottawattamie County,195700,3067,1.32\r
IA,Poweshiek County,209300,2563,1.11\r
IA,Ringgold County,156200,2098,1.15\r
IA,Sac County,141400,1556,0.93\r
IA,Scott County,222000,3273,1.44\r
IA,Shelby County,164000,2094,1.19\r
IA,Sioux County,250100,2801,1.08\r
IA,Story County,258700,3632,1.36\r
IA,Tama County,148600,2043,1.20\r
IA,Taylor County,117200,1482,1.14\r
IA,Union County,122000,2197,1.48\r
IA,Van Buren County,114600,1355,0.78\r
IA,Wapello County,125100,1974,1.37\r
IA,Warren County,269600,3865,1.39\r
IA,Washington County,203900,2788,1.20\r
IA,Wayne County,111300,1509,1.14\r
IA,Webster County,153800,2138,1.39\r
IA,Winnebago County,135000,1781,1.35\r
IA,Winneshiek County,259200,2894,0.99\r
IA,Woodbury County,183200,2656,1.39\r
IA,Worth County,145800,1600,0.91\r
IA,Wright County,119600,1806,1.28\r
KS,Allen County,107600,1796,1.30\r
KS,Anderson County,171400,2353,1.37\r
KS,Atchison County,145700,1925,1.31\r
KS,Barber County,97000,1648,1.36\r
KS,Barton County,126400,2126,1.57\r
KS,Bourbon County,113800,1789,1.35\r
KS,Brown County,118100,1461,1.06\r
KS,Butler County,217600,3177,1.47\r
KS,Chase County,109700,1500,1.26\r
KS,Chautauqua County,65500,991,1.00\r
KS,Cherokee County,100100,1219,1.06\r
KS,Cheyenne County,125900,1636,1.35\r
KS,Clark County,87600,1699,1.05\r
KS,Clay County,155900,2055,1.32\r
KS,Cloud County,100000,1704,1.50\r
KS,Coffey County,157400,1717,0.91\r
KS,Comanche County,69600,1500,1.93\r
KS,Cowley County,120900,1999,1.15\r
KS,Crawford County,132600,1406,1.06\r
KS,Decatur County,89500,1604,1.51\r
KS,Dickinson County,146800,2154,1.38\r
KS,Doniphan County,135200,1445,0.91\r
KS,Douglas County,309400,3776,1.19\r
KS,Edwards County,70900,1120,1.18\r
KS,Elk County,68500,1388,1.66\r
KS,Ellis County,216300,2682,1.12\r
KS,Ellsworth County,114900,1693,1.46\r
KS,Finney County,201400,2900,1.36\r
KS,Ford County,151100,2300,1.34\r
KS,Franklin County,198700,2810,1.31\r
KS,Geary County,172700,2496,1.47\r
KS,Gove County,118400,1730,1.27\r
KS,Graham County,89900,1641,1.47\r
KS,Grant County,110300,1670,1.21\r
KS,Gray County,206000,3071,1.35\r
KS,Greeley County,115200,2178,1.79\r
KS,Greenwood County,88700,1348,1.22\r
KS,Hamilton County,115800,1729,1.58\r
KS,Harper County,83800,1495,1.56\r
KS,Harvey County,180300,2715,1.40\r
KS,Haskell County,165100,2396,1.35\r
KS,Hodgeman County,101600,1683,1.35\r
KS,Jackson County,207300,2363,1.10\r
KS,Jefferson County,216900,2733,1.11\r
KS,Jewell County,64600,1247,1.21\r
KS,Johnson County,391200,4447,1.12\r
KS,Kearny County,200900,2108,1.14\r
KS,Kingman County,111100,1935,1.38\r
KS,Kiowa County,155300,1720,1.21\r
KS,Labette County,94600,1559,1.40\r
KS,Lane County,127100,1680,1.37\r
KS,Leavenworth County,282900,3424,1.03\r
KS,Lincoln County,96900,1419,1.54\r
KS,Linn County,173600,2007,1.00\r
KS,Logan County,117900,1932,1.69\r
KS,Lyon County,150600,2341,1.36\r
KS,McPherson County,211200,2901,1.33\r
KS,Marion County,124200,2006,1.45\r
KS,Marshall County,127700,1574,1.14\r
KS,Meade County,148900,2005,1.12\r
KS,Miami County,287700,3643,1.19\r
KS,Mitchell County,133800,2217,1.49\r
KS,Montgomery County,101700,1754,1.56\r
KS,Morris County,129600,1898,1.44\r
KS,Morton County,96100,1995,1.84\r
KS,Nemaha County,217200,2080,0.91\r
KS,Neosho County,111300,1637,1.41\r
KS,Ness County,89700,1751,1.55\r
KS,Norton County,101500,1724,1.10\r
KS,Osage County,156800,2343,1.32\r
KS,Osborne County,86400,1465,1.34\r
KS,Ottawa County,166000,2760,1.34\r
KS,Pawnee County,93000,1887,1.69\r
KS,Phillips County,96500,1738,1.19\r
KS,Pottawatomie County,245900,2792,1.00\r
KS,Pratt County,114600,1993,1.55\r
KS,Rawlins County,103800,1620,1.43\r
KS,Reno County,132500,2158,1.48\r
KS,Republic County,75600,1350,1.43\r
KS,Rice County,104600,1593,1.35\r
KS,Riley County,237100,3466,1.41\r
KS,Rooks County,89000,1718,1.54\r
KS,Rush County,83600,1562,1.33\r
KS,Russell County,119000,2218,1.56\r
KS,Saline County,179600,2345,1.34\r
KS,Scott County,160000,2640,1.57\r
KS,Sedgwick County,203300,2461,1.18\r
KS,Seward County,136500,2284,1.56\r
KS,Shawnee County,180900,2705,1.34\r
KS,Sheridan County,167200,2490,1.21\r
KS,Sherman County,136700,2171,1.45\r
KS,Smith County,94100,1722,1.71\r
KS,Stafford County,97600,1550,1.26\r
KS,Stanton County,67800,1667,1.91\r
KS,Stevens County,129300,2433,1.78\r
KS,Sumner County,135100,2130,1.36\r
KS,Thomas County,172700,2440,1.34\r
KS,Trego County,120900,1753,1.39\r
KS,Wabaunsee County,177300,2276,1.06\r
KS,Wallace County,105000,1405,1.38\r
KS,Washington County,117100,1607,0.90\r
KS,Wichita County,99300,1728,1.35\r
KS,Wilson County,93500,1387,1.27\r
KS,Woodson County,81200,1569,1.36\r
KS,Wyandotte County,172300,2509,1.39\r
KY,Adair County,150800,971,0.56\r
KY,Allen County,192300,1046,0.57\r
KY,Anderson County,225100,1697,0.72\r
KY,Ballard County,145800,1065,0.66\r
KY,Barren County,178000,1212,0.59\r
KY,Bath County,129800,850,0.56\r
KY,Bell County,89000,723,0.57\r
KY,Boone County,277300,2372,0.84\r
KY,Bourbon County,229300,1627,0.57\r
KY,Boyd County,130700,1156,0.79\r
KY,Boyle County,209900,1731,0.76\r
KY,Bracken County,125000,1149,0.73\r
KY,Breathitt County,70300,510,0.66\r
KY,Breckinridge County,156700,916,0.54\r
KY,Bullitt County,247200,2050,0.84\r
KY,Butler County,111100,645,0.50\r
KY,Caldwell County,118500,643,0.52\r
KY,Calloway County,183200,1195,0.61\r
KY,Campbell County,252000,2556,1.06\r
KY,Carlisle County,120400,945,0.51\r
KY,Carroll County,140900,1070,0.62\r
KY,Carter County,132800,649,0.45\r
KY,Casey County,136300,812,0.54\r
KY,Christian County,173600,1126,0.59\r
KY,Clark County,205800,1451,0.75\r
KY,Clay County,90700,634,0.49\r
KY,Clinton County,122200,637,0.42\r
KY,Crittenden County,127300,731,0.47\r
KY,Cumberland County,141100,760,0.51\r
KY,Daviess County,199900,1675,0.81\r
KY,Edmonson County,160300,881,0.51\r
KY,Elliott County,123500,755,0.50\r
KY,Estill County,119500,799,0.63\r
KY,Fayette County,293500,2542,0.84\r
KY,Fleming County,134700,866,0.57\r
KY,Floyd County,98700,748,0.67\r
KY,Franklin County,216600,1716,0.73\r
KY,Fulton County,79100,634,0.64\r
KY,Gallatin County,178200,1476,0.71\r
KY,Garrard County,204900,1422,0.59\r
KY,Grant County,209500,1432,0.66\r
KY,Graves County,147800,970,0.58\r
KY,Grayson County,164600,930,0.50\r
KY,Green County,125000,817,0.17\r
KY,Greenup County,134000,1171,0.94\r
KY,Hancock County,141200,930,0.66\r
KY,Hardin County,225800,1480,0.63\r
KY,Harlan County,73700,732,0.74\r
KY,Harrison County,202100,1328,0.50\r
KY,Hart County,146000,965,0.68\r
KY,Henderson County,171900,1548,0.86\r
KY,Henry County,197900,1611,0.73\r
KY,Hickman County,115700,779,0.55\r
KY,Hopkins County,142800,1104,0.73\r
KY,Jackson County,111500,687,0.47\r
KY,Jefferson County,248400,2136,0.85\r
KY,Jessamine County,268100,1960,0.73\r
KY,Johnson County,120200,792,0.57\r
KY,Kenton County,244400,2395,0.96\r
KY,Knott County,77000,571,0.51\r
KY,Knox County,118700,779,0.54\r
KY,Larue County,183500,1104,0.58\r
KY,Laurel County,159500,906,0.49\r
KY,Lawrence County,111700,793,0.61\r
KY,Lee County,83900,705,0.76\r
KY,Leslie County,69000,563,0.67\r
KY,Letcher County,67400,648,0.67\r
KY,Lewis County,96000,617,0.50\r
KY,Lincoln County,147300,1066,0.64\r
KY,Livingston County,125600,770,0.54\r
KY,Logan County,164900,1010,0.65\r
KY,Lyon County,189500,1196,0.57\r
KY,McCracken County,188100,1410,0.79\r
KY,McCreary County,85300,554,0.47\r
KY,McLean County,148500,954,0.66\r
KY,Madison County,232000,1698,0.71\r
KY,Magoffin County,89000,694,0.40\r
KY,Marion County,168100,1157,0.60\r
KY,Marshall County,173800,1252,0.67\r
KY,Martin County,86900,716,0.56\r
KY,Mason County,161500,1055,0.64\r
KY,Meade County,207900,1408,0.66\r
KY,Menifee County,125800,644,0.45\r
KY,Mercer County,202300,1672,0.72\r
KY,Metcalfe County,110200,743,0.51\r
KY,Monroe County,115900,891,0.56\r
KY,Montgomery County,172200,1265,0.75\r
KY,Morgan County,118200,780,0.54\r
KY,Muhlenberg County,127400,790,0.59\r
KY,Nelson County,238000,1891,0.74\r
KY,Nicholas County,123000,729,0.51\r
KY,Ohio County,121400,753,0.58\r
KY,Oldham County,393100,3519,0.92\r
KY,Owen County,168700,1220,0.64\r
KY,Owsley County,80100,570,0.58\r
KY,Pendleton County,159800,1275,0.65\r
KY,Perry County,91800,643,0.60\r
KY,Pike County,112000,772,0.64\r
KY,Powell County,141100,875,0.50\r
KY,Pulaski County,166900,1057,0.50\r
KY,Robertson County,165100,893,0.39\r
KY,Rockcastle County,123600,596,0.49\r
KY,Rowan County,161800,885,0.56\r
KY,Russell County,163200,929,0.50\r
KY,Scott County,288500,1908,0.62\r
KY,Shelby County,304800,2339,0.73\r
KY,Simpson County,229400,1371,0.61\r
KY,Spencer County,330000,2188,0.65\r
KY,Taylor County,174200,1202,0.61\r
KY,Todd County,166700,909,0.55\r
KY,Trigg County,207700,1162,0.63\r
KY,Trimble County,172000,1139,0.56\r
KY,Union County,104500,927,0.80\r
KY,Warren County,258000,1668,0.62\r
KY,Washington County,179200,1174,0.58\r
KY,Wayne County,135700,758,0.50\r
KY,Webster County,112900,993,0.68\r
KY,Whitley County,131800,849,0.57\r
KY,Wolfe County,75800,414,0.37\r
KY,Woodford County,299700,2108,0.67\r
LA,Acadia Parish,155500,483,0.36\r
LA,Allen Parish,104500,267,0.34\r
LA,Ascension Parish,279600,1519,0.51\r
LA,Assumption Parish,150300,552,0.37\r
LA,Avoyelles Parish,122400,249,0.22\r
LA,Beauregard Parish,161700,576,0.21\r
LA,Bienville Parish,99500,301,0.24\r
LA,Bossier Parish,227200,1445,0.66\r
LA,Caddo Parish,175700,1085,0.68\r
LA,Calcasieu Parish,217000,968,0.47\r
LA,Caldwell Parish,93300,415,0.29\r
LA,Cameron Parish,202500,936,0.43\r
LA,Catahoula Parish,101800,325,0.25\r
LA,Claiborne Parish,82100,356,0.26\r
LA,Concordia Parish,103800,384,0.31\r
LA,De Soto Parish,154900,540,0.31\r
LA,East Baton Rouge Parish,248800,1656,0.63\r
LA,East Carroll Parish,100500,277,0.32\r
LA,East Feliciana Parish,228100,339,0.20\r
LA,Evangeline Parish,124600,362,0.31\r
LA,Franklin Parish,113000,351,0.25\r
LA,Grant Parish,143300,862,0.33\r
LA,Iberia Parish,164500,593,0.36\r
LA,Iberville Parish,172800,556,0.35\r
LA,Jackson Parish,115600,352,0.24\r
LA,Jefferson Parish,251400,1312,0.57\r
LA,Jefferson Davis Parish,150800,442,0.45\r
LA,Lafayette Parish,242900,1380,0.57\r
LA,Lafourche Parish,193900,1038,0.42\r
LA,LaSalle Parish,119500,532,0.28\r
LA,Lincoln Parish,210100,971,0.46\r
LA,Livingston Parish,230600,1066,0.44\r
LA,Madison Parish,96200,313,0.31\r
LA,Morehouse Parish,118800,530,0.49\r
LA,Natchitoches Parish,171300,755,0.40\r
LA,Orleans Parish,315700,2606,0.85\r
LA,Ouachita Parish,194400,1054,0.52\r
LA,Plaquemines Parish,282900,1427,0.43\r
LA,Pointe Coupee Parish,179300,565,0.32\r
LA,Rapides Parish,181100,1000,0.48\r
LA,Red River Parish,119700,506,0.21\r
LA,Richland Parish,141900,401,0.23\r
LA,Sabine Parish,123100,484,0.25\r
LA,St. Bernard Parish,202500,961,0.34\r
LA,St. Charles Parish,263700,1562,0.54\r
LA,St. Helena Parish,77300,469,0.13\r
LA,St. James Parish,211800,1113,0.47\r
LA,St. John the Baptist Parish,193200,877,0.42\r
LA,St. Landry Parish,142500,411,0.25\r
LA,St. Martin Parish,164200,725,0.35\r
LA,St. Mary Parish,138900,545,0.38\r
LA,St. Tammany Parish,284000,2028,0.71\r
LA,Tangipahoa Parish,212900,882,0.34\r
LA,Tensas Parish,86300,221,0.33\r
LA,Terrebonne Parish,187200,836,0.40\r
LA,Union Parish,112500,518,0.32\r
LA,Vermilion Parish,163300,589,0.33\r
LA,Vernon Parish,156000,819,0.27\r
LA,Washington Parish,155700,507,0.27\r
LA,Webster Parish,114500,412,0.29\r
LA,West Baton Rouge Parish,229900,1251,0.47\r
LA,West Feliciana Parish,245700,1556,0.43\r
LA,Winn Parish,108500,325,0.19\r
ME,Androscoggin County,252800,2940,1.19\r
ME,Aroostook County,149700,1672,1.06\r
ME,Cumberland County,451200,4707,1.01\r
ME,Franklin County,194700,2027,0.99\r
ME,Hancock County,310400,2561,0.84\r
ME,Kennebec County,238200,2605,1.04\r
ME,Knox County,324900,3786,1.08\r
ME,Lincoln County,332700,2828,0.85\r
ME,Oxford County,217300,2162,0.87\r
ME,Penobscot County,214100,2481,1.11\r
ME,Piscataquis County,170200,1537,0.78\r
ME,Sagadahoc County,333300,3470,0.99\r
ME,Somerset County,166900,1798,0.99\r
ME,Waldo County,257700,2684,1.00\r
ME,Washington County,161800,1683,0.93\r
ME,York County,395700,3787,0.89\r
MD,Allegany County,154900,1636,0.94\r
MD,Anne Arundel County,467900,3957,0.80\r
MD,Baltimore County,349300,3736,0.96\r
MD,Calvert County,460200,3885,0.83\r
MD,Caroline County,290100,2619,0.75\r
MD,Carroll County,434000,3934,0.87\r
MD,Cecil County,343400,3068,0.86\r
MD,Charles County,428500,4339,0.97\r
MD,Dorchester County,262400,2456,0.84\r
MD,Frederick County,464600,4584,0.94\r
MD,Garrett County,235300,1836,0.72\r
MD,Harford County,386400,3448,0.83\r
MD,Howard County,597900,6987,1.11\r
MD,Kent County,330900,3025,0.92\r
MD,Montgomery County,640300,5539,0.85\r
MD,Prince George's County,426000,4771,1.06\r
MD,Queen Anne's County,462700,3623,0.74\r
MD,St. Mary's County,407600,3424,0.77\r
MD,Somerset County,173200,1591,0.70\r
MD,Talbot County,409700,2647,0.56\r
MD,Washington County,296100,2481,0.81\r
MD,Wicomico County,254700,2171,0.77\r
MD,Worcester County,374700,2738,0.73\r
MD,Baltimore city,229600,3354,1.37\r
MA,Barnstable County,629000,4239,0.65\r
MA,Berkshire County,305400,4036,1.13\r
MA,Bristol County,451200,4807,1.03\r
MA,Dukes County,1165800,5828,0.46\r
MA,Essex County,619100,6430,1.02\r
MA,Franklin County,329000,4720,1.32\r
MA,Hampden County,298800,4455,1.41\r
MA,Hampshire County,390300,5589,1.36\r
MA,Middlesex County,727800,7501,1.01\r
MA,Nantucket County,1593800,3974,0.27\r
MA,Norfolk County,683900,7261,1.02\r
MA,Plymouth County,556000,6502,1.06\r
MA,Suffolk County,705800,4649,0.69\r
MA,Worcester County,423700,5438,1.25\r
MI,Alcona County,162800,1341,0.81\r
MI,Alger County,176200,1656,0.89\r
MI,Allegan County,267100,2884,1.00\r
MI,Alpena County,153900,1639,1.01\r
MI,Antrim County,255500,2157,0.80\r
MI,Arenac County,150600,1707,1.00\r
MI,Baraga County,138100,1679,0.86\r
MI,Barry County,264100,2769,0.96\r
MI,Bay County,152200,2271,1.31\r
MI,Benzie County,285700,2262,0.77\r
MI,Berrien County,224300,2429,1.02\r
MI,Branch County,162500,1879,1.01\r
MI,Calhoun County,162800,2368,1.34\r
MI,Cass County,218000,2116,0.93\r
MI,Charlevoix County,276800,2493,0.84\r
MI,Cheboygan County,192500,1704,0.87\r
MI,Chippewa County,161900,2038,1.12\r
MI,Clare County,133800,1489,0.99\r
MI,Clinton County,259500,3185,1.19\r
MI,Crawford County,163000,1734,1.00\r
MI,Delta County,157100,1771,1.06\r
MI,Dickinson County,153300,1940,1.15\r
MI,Eaton County,216900,3067,1.34\r
MI,Emmet County,315700,2634,0.82\r
MI,Genesee County,182400,2487,1.25\r
MI,Gladwin County,162300,1867,1.01\r
MI,Gogebic County,107200,1535,1.22\r
MI,Grand Traverse County,339400,3010,0.84\r
MI,Gratiot County,147500,1826,1.10\r
MI,Hillsdale County,176100,1738,0.91\r
MI,Houghton County,159900,1858,1.13\r
MI,Huron County,154300,1829,1.07\r
MI,Ingham County,198800,3640,1.76\r
MI,Ionia County,198500,2237,1.00\r
MI,Iosco County,142200,1359,0.88\r
MI,Iron County,109100,1467,1.05\r
MI,Isabella County,170400,2276,1.17\r
MI,Jackson County,193700,2432,1.11\r
MI,Kalamazoo County,241800,3498,1.35\r
MI,Kalkaska County,188900,1646,0.88\r
MI,Kent County,289900,3217,1.05\r
MI,Keweenaw County,169800,1689,1.00\r
MI,Lake County,133900,1456,0.81\r
MI,Lapeer County,239000,2202,0.81\r
MI,Leelanau County,458400,3118,0.66\r
MI,Lenawee County,196800,2492,1.15\r
MI,Livingston County,356800,3454,0.95\r
MI,Luce County,112000,1097,0.77\r
MI,Mackinac County,174500,1863,0.86\r
MI,Macomb County,243900,3404,1.23\r
MI,Manistee County,182200,1898,0.91\r
MI,Marquette County,216500,2109,0.99\r
MI,Mason County,219600,2334,0.98\r
MI,Mecosta County,178900,1778,0.93\r
MI,Menominee County,151800,1537,0.93\r
MI,Midland County,195400,2875,1.39\r
MI,Missaukee County,170400,1675,0.83\r
MI,Monroe County,228900,2648,1.04\r
MI,Montcalm County,185500,1876,0.99\r
MI,Montmorency County,158600,1364,0.84\r
MI,Muskegon County,198300,2348,1.10\r
MI,Newaygo County,186700,2055,0.98\r
MI,Oakland County,343600,4371,1.25\r
MI,Oceana County,190100,1914,0.82\r
MI,Ogemaw County,154900,1464,0.91\r
MI,Ontonagon County,111700,1294,1.13\r
MI,Osceola County,155400,1584,0.91\r
MI,Oscoda County,125500,1177,0.79\r
MI,Otsego County,219700,1755,0.77\r
MI,Ottawa County,323400,3313,1.03\r
MI,Presque Isle County,151300,1432,0.85\r
MI,Roscommon County,158700,1604,0.89\r
MI,Saginaw County,152800,2284,1.34\r
MI,St. Clair County,224600,2562,1.04\r
MI,St. Joseph County,178300,1959,1.01\r
MI,Sanilac County,168300,1520,0.80\r
MI,Schoolcraft County,141800,1407,0.89\r
MI,Shiawassee County,171600,2251,1.12\r
MI,Tuscola County,149500,1812,1.09\r
MI,Van Buren County,206500,2536,1.11\r
MI,Washtenaw County,374100,5678,1.46\r
MI,Wayne County,178500,2904,1.47\r
MI,Wexford County,170400,1927,1.06\r
MN,Aitkin County,255800,1407,0.58\r
MN,Anoka County,346500,3271,0.94\r
MN,Becker County,291000,2014,0.70\r
MN,Beltrami County,237500,2309,0.80\r
MN,Benton County,271000,2651,0.92\r
MN,Big Stone County,169100,1473,0.87\r
MN,Blue Earth County,266700,2601,0.96\r
MN,Brown County,191200,1976,1.00\r
MN,Carlton County,245100,2862,1.08\r
MN,Carver County,453600,4501,0.96\r
MN,Cass County,288300,1615,0.56\r
MN,Chippewa County,156100,1711,1.03\r
MN,Chisago County,351900,3780,1.02\r
MN,Clay County,265500,3013,1.11\r
MN,Clearwater County,192100,1295,0.69\r
MN,Cook County,336200,2304,0.69\r
MN,Cottonwood County,169300,1781,1.05\r
MN,Crow Wing County,306800,2283,0.72\r
MN,Dakota County,381000,3749,0.96\r
MN,Dodge County,287700,3191,1.01\r
MN,Douglas County,321400,2674,0.84\r
MN,Faribault County,135300,1334,0.90\r
MN,Fillmore County,221100,2076,0.81\r
MN,Freeborn County,171100,1907,1.08\r
MN,Goodhue County,285100,2998,0.98\r
MN,Grant County,191000,1783,0.86\r
MN,Hennepin County,392900,4480,1.10\r
MN,Houston County,239000,2756,1.03\r
MN,Hubbard County,282600,2217,0.74\r
MN,Isanti County,306200,3081,0.97\r
MN,Itasca County,225200,1945,0.86\r
MN,Jackson County,157100,1460,0.84\r
MN,Kanabec County,228100,2582,1.08\r
MN,Kandiyohi County,243200,2492,0.91\r
MN,Kittson County,134800,1239,0.81\r
MN,Koochiching County,156600,1156,0.79\r
MN,Lac qui Parle County,157600,1422,0.90\r
MN,Lake County,241300,1765,0.61\r
MN,Lake of the Woods County,216100,1419,0.82\r
MN,Le Sueur County,316500,3366,0.98\r
MN,Lincoln County,164400,1574,0.90\r
MN,Lyon County,200700,2126,0.98\r
MN,McLeod County,246100,2840,1.09\r
MN,Mahnomen County,161900,1509,0.87\r
MN,Marshall County,164500,1315,0.82\r
MN,Martin County,163500,1671,1.00\r
MN,Meeker County,249000,2243,0.83\r
MN,Mille Lacs County,258300,2698,0.96\r
MN,Morrison County,248500,2190,0.81\r
MN,Mower County,185200,1907,0.98\r
MN,Murray County,185400,1471,0.75\r
MN,Nicollet County,270300,3046,1.04\r
MN,Nobles County,197200,1956,0.86\r
MN,Norman County,147100,1378,0.91\r
MN,Olmsted County,331700,3525,1.01\r
MN,Otter Tail County,273000,2093,0.73\r
MN,Pennington County,195500,2458,1.08\r
MN,Pine County,239300,2068,0.83\r
MN,Pipestone County,140200,1209,0.83\r
MN,Polk County,222800,2245,1.01\r
MN,Pope County,255100,1967,0.69\r
MN,Ramsey County,326600,3966,1.19\r
MN,Red Lake County,162000,1622,1.01\r
MN,Redwood County,158200,1581,0.82\r
MN,Renville County,163200,1691,1.01\r
MN,Rice County,320200,3115,1.01\r
MN,Rock County,224300,1590,0.73\r
MN,Roseau County,183700,1779,0.94\r
MN,St. Louis County,221400,2271,1.02\r
MN,Scott County,419400,4230,0.95\r
MN,Sherburne County,361400,3560,0.95\r
MN,Sibley County,231900,2544,0.95\r
MN,Stearns County,273400,2742,0.91\r
MN,Steele County,245400,2964,1.16\r
MN,Stevens County,202800,1634,0.82\r
MN,Swift County,161400,1386,0.80\r
MN,Todd County,207700,1982,0.95\r
MN,Traverse County,114100,1126,0.92\r
MN,Wabasha County,264400,2785,0.95\r
MN,Wadena County,173000,1806,1.01\r
MN,Waseca County,220800,2603,1.13\r
MN,Washington County,422000,4164,0.94\r
MN,Watonwan County,162400,1700,1.02\r
MN,Wilkin County,182200,1435,0.91\r
MN,Winona County,235400,2180,0.86\r
MN,Wright County,358900,3523,0.95\r
MN,Yellow Medicine County,154700,1606,0.96\r
MS,Adams County,108700,974,0.51\r
MS,Alcorn County,142100,831,0.46\r
MS,Amite County,100800,386,0.33\r
MS,Attala County,104600,707,0.54\r
MS,Benton County,105100,720,0.39\r
MS,Bolivar County,130000,950,0.55\r
MS,Calhoun County,90300,600,0.55\r
MS,Carroll County,109600,577,0.51\r
MS,Chickasaw County,109800,800,0.42\r
MS,Choctaw County,117200,563,0.40\r
MS,Claiborne County,82700,403,0.31\r
MS,Clarke County,118100,666,0.41\r
MS,Clay County,129100,810,0.57\r
MS,Coahoma County,90300,1012,0.75\r
MS,Copiah County,114100,820,0.42\r
MS,Covington County,105100,619,0.41\r
MS,DeSoto County,269600,1613,0.53\r
MS,Forrest County,168000,1361,0.70\r
MS,Franklin County,101900,739,0.54\r
MS,George County,166900,1044,0.53\r
MS,Greene County,92700,791,0.52\r
MS,Grenada County,132200,1355,0.75\r
MS,Hancock County,224200,1583,0.66\r
MS,Harrison County,212200,1370,0.59\r
MS,Hinds County,159900,1403,0.72\r
MS,Holmes County,80400,690,0.51\r
MS,Humphreys County,87800,861,0.74\r
MS,Itawamba County,142400,835,0.42\r
MS,Jackson County,193100,1366,0.67\r
MS,Jasper County,107100,737,0.41\r
MS,Jefferson County,81300,698,0.62\r
MS,Jefferson Davis County,90100,800,0.53\r
MS,Jones County,143100,1053,0.70\r
MS,Kemper County,99600,563,0.49\r
MS,Lafayette County,315400,1719,0.52\r
MS,Lamar County,224700,1479,0.63\r
MS,Lauderdale County,133300,1228,0.65\r
MS,Lawrence County,100000,674,0.61\r
MS,Leake County,116800,778,0.58\r
MS,Lee County,199500,1384,0.70\r
MS,Leflore County,101200,1033,0.77\r
MS,Lincoln County,155800,1089,0.57\r
MS,Lowndes County,164100,992,0.54\r
MS,Madison County,311100,2108,0.62\r
MS,Marion County,122800,922,0.57\r
MS,Marshall County,167900,1213,0.60\r
MS,Monroe County,120800,843,0.48\r
MS,Montgomery County,126800,1269,0.81\r
MS,Neshoba County,100000,893,0.53\r
MS,Newton County,106300,778,0.49\r
MS,Noxubee County,90800,868,0.39\r
MS,Oktibbeha County,237700,1691,0.69\r
MS,Panola County,127800,826,0.56\r
MS,Pearl River County,182300,1189,0.58\r
MS,Perry County,124000,763,0.44\r
MS,Pike County,110800,975,0.60\r
MS,Pontotoc County,157100,911,0.50\r
MS,Prentiss County,122500,894,0.48\r
MS,Quitman County,69600,740,0.72\r
MS,Rankin County,237400,1428,0.58\r
MS,Scott County,106700,710,0.51\r
MS,Sharkey County,98000,861,0.72\r
MS,Simpson County,122200,751,0.44\r
MS,Smith County,112600,469,0.38\r
MS,Stone County,161100,1134,0.49\r
MS,Sunflower County,100300,930,0.65\r
MS,Tallahatchie County,82300,503,0.45\r
MS,Tate County,209000,1354,0.63\r
MS,Tippah County,124100,956,0.56\r
MS,Tishomingo County,145100,705,0.34\r
MS,Tunica County,175900,940,0.45\r
MS,Union County,163400,918,0.42\r
MS,Walthall County,126600,913,0.49\r
MS,Warren County,156400,1244,0.47\r
MS,Washington County,104000,891,0.92\r
MS,Wayne County,91100,578,0.47\r
MS,Webster County,120100,821,0.44\r
MS,Wilkinson County,90000,895,0.62\r
MS,Winston County,124600,806,0.49\r
MS,Yalobusha County,122300,809,0.47\r
MS,Yazoo County,153800,1197,0.53\r
MO,Adair County,165700,1276,0.67\r
MO,Andrew County,215400,1568,0.69\r
MO,Atchison County,106800,1241,1.06\r
MO,Audrain County,143100,1131,0.72\r
MO,Barry County,187800,988,0.46\r
MO,Barton County,136500,963,0.59\r
MO,Bates County,170800,1039,0.56\r
MO,Benton County,177900,937,0.47\r
MO,Bollinger County,179800,1034,0.48\r
MO,Boone County,272800,2328,0.82\r
MO,Buchanan County,166300,1281,0.74\r
MO,Butler County,145100,967,0.64\r
MO,Caldwell County,166500,1338,0.64\r
MO,Callaway County,201600,1548,0.66\r
MO,Camden County,305400,1426,0.46\r
MO,Cape Girardeau County,220700,1421,0.63\r
MO,Carroll County,117500,924,0.69\r
MO,Carter County,159400,677,0.44\r
MO,Cass County,292400,2504,0.83\r
MO,Cedar County,168100,1044,0.59\r
MO,Chariton County,160900,1032,0.69\r
MO,Christian County,274900,1938,0.69\r
MO,Clark County,130700,1134,0.66\r
MO,Clay County,275600,2941,1.06\r
MO,Clinton County,226800,1845,0.72\r
MO,Cole County,229600,1769,0.73\r
MO,Cooper County,203500,1334,0.63\r
MO,Crawford County,172600,972,0.51\r
MO,Dade County,170600,1055,0.57\r
MO,Dallas County,190300,756,0.42\r
MO,Daviess County,161800,1067,0.49\r
MO,DeKalb County,169200,1285,0.59\r
MO,Dent County,167500,878,0.35\r
MO,Douglas County,168200,740,0.38\r
MO,Dunklin County,97600,688,0.71\r
MO,Franklin County,227600,1813,0.73\r
MO,Gasconade County,179900,1315,0.63\r
MO,Gentry County,134000,1249,0.74\r
MO,Greene County,221300,1572,0.72\r
MO,Grundy County,112500,1125,0.77\r
MO,Harrison County,109500,973,0.80\r
MO,Henry County,160600,1296,0.62\r
MO,Hickory County,176100,722,0.40\r
MO,Holt County,138200,967,0.79\r
MO,Howard County,159400,1227,0.53\r
MO,Howell County,173000,872,0.44\r
MO,Iron County,119300,810,0.49\r
MO,Jackson County,230500,2575,1.13\r
MO,Jasper County,166900,1196,0.68\r
MO,Jefferson County,237200,1906,0.80\r
MO,Johnson County,235700,1565,0.69\r
MO,Knox County,101400,842,0.65\r
MO,Laclede County,168400,1011,0.54\r
MO,Lafayette County,216500,1581,0.69\r
MO,Lawrence County,175100,1032,0.49\r
MO,Lewis County,130200,919,0.64\r
MO,Lincoln County,244300,1811,0.69\r
MO,Linn County,123300,888,0.70\r
MO,Livingston County,147700,1202,0.75\r
MO,McDonald County,154700,712,0.35\r
MO,Macon County,149100,1035,0.65\r
MO,Madison County,159000,1130,0.64\r
MO,Maries County,219100,1115,0.45\r
MO,Marion County,162000,1335,0.75\r
MO,Mercer County,104900,1006,0.69\r
MO,Miller County,192600,1102,0.55\r
MO,Mississippi County,109000,880,0.77\r
MO,Moniteau County,181900,1245,0.61\r
MO,Monroe County,149300,1192,0.74\r
MO,Montgomery County,178700,1351,0.58\r
MO,Morgan County,194400,1082,0.48\r
MO,New Madrid County,111800,814,0.67\r
MO,Newton County,190700,1207,0.62\r
MO,Nodaway County,177500,1368,0.78\r
MO,Oregon County,113300,627,0.49\r
MO,Osage County,223300,1307,0.51\r
MO,Ozark County,168600,737,0.43\r
MO,Pemiscot County,97000,925,0.79\r
MO,Perry County,188200,1395,0.57\r
MO,Pettis County,166300,1289,0.65\r
MO,Phelps County,206500,1312,0.63\r
MO,Pike County,146000,979,0.61\r
MO,Platte County,345100,3613,1.04\r
MO,Polk County,205800,1137,0.52\r
MO,Pulaski County,189800,1159,0.60\r
MO,Putnam County,119500,1211,0.86\r
MO,Ralls County,168200,1229,0.64\r
MO,Randolph County,159300,1235,0.81\r
MO,Ray County,198800,1594,0.72\r
MO,Reynolds County,151700,560,0.42\r
MO,Ripley County,119600,550,0.48\r
MO,St. Charles County,320800,3480,1.06\r
MO,St. Clair County,157100,966,0.51\r
MO,Ste. Genevieve County,222200,1395,0.66\r
MO,St. Francois County,169300,1188,0.63\r
MO,St. Louis County,276800,3335,1.14\r
MO,Saline County,150500,1177,0.66\r
MO,Schuyler County,137500,1083,0.72\r
MO,Scotland County,158800,1248,0.65\r
MO,Scott County,154400,957,0.58\r
MO,Shannon County,157500,676,0.36\r
MO,Shelby County,99900,860,0.81\r
MO,Stoddard County,143300,939,0.67\r
MO,Stone County,249000,1168,0.44\r
MO,Sullivan County,115600,795,0.56\r
MO,Taney County,218800,1196,0.54\r
MO,Texas County,146700,713,0.44\r
MO,Vernon County,158800,1067,0.64\r
MO,Warren County,260400,1809,0.59\r
MO,Washington County,129400,719,0.52\r
MO,Wayne County,107400,563,0.54\r
MO,Webster County,228800,1196,0.49\r
MO,Worth County,96600,789,0.88\r
MO,Wright County,160100,640,0.34\r
MO,St. Louis city,197500,2033,1.03\r
MT,Beaverhead County,308300,2069,0.51\r
MT,Big Horn County,143400,1574,0.56\r
MT,Blaine County,155500,2080,0.68\r
MT,Broadwater County,426600,2384,0.50\r
MT,Carbon County,420800,2281,0.42\r
MT,Carter County,199200,904,0.20\r
MT,Cascade County,265300,2320,0.77\r
MT,Chouteau County,207800,1566,0.64\r
MT,Custer County,219100,2264,0.80\r
MT,Daniels County,184800,1610,1.04\r
MT,Dawson County,185300,2110,1.00\r
MT,Deer Lodge County,231700,1803,0.66\r
MT,Fallon County,244800,1220,0.43\r
MT,Fergus County,236100,1769,0.77\r
MT,Flathead County,535500,3120,0.54\r
MT,Gallatin County,667600,3933,0.55\r
MT,Garfield County,169900,1052,0.56\r
MT,Glacier County,165100,1391,0.49\r
MT,Golden Valley County,212200,1132,0.36\r
MT,Granite County,352700,2130,0.42\r
MT,Hill County,202600,1980,0.90\r
MT,Jefferson County,446900,2446,0.51\r
MT,Judith Basin County,238300,1066,0.50\r
MT,Lake County,421800,2561,0.48\r
MT,Lewis and Clark County,393500,3113,0.73\r
MT,Liberty County,169100,1570,1.26\r
MT,Lincoln County,296500,1615,0.50\r
MT,McCone County,211600,1429,0.74\r
MT,Madison County,470100,1937,0.34\r
MT,Meagher County,259800,1725,0.42\r
MT,Mineral County,364300,1758,0.50\r
MT,Missoula County,472100,4150,0.78\r
MT,Musselshell County,235000,1287,0.51\r
MT,Park County,467500,2641,0.38\r
MT,Petroleum County,201400,1211,0.57\r
MT,Phillips County,197600,1551,0.54\r
MT,Pondera County,206100,1651,0.73\r
MT,Powder River County,192100,1304,0.32\r
MT,Powell County,306500,2104,0.53\r
MT,Prairie County,165700,1391,0.49\r
MT,Ravalli County,476600,2380,0.41\r
MT,Richland County,263000,1934,0.72\r
MT,Roosevelt County,118800,1522,0.67\r
MT,Rosebud County,182400,1285,0.51\r
MT,Sanders County,359000,1889,0.46\r
MT,Sheridan County,124000,1521,1.01\r
MT,Silver Bow County,255200,2500,0.84\r
MT,Stillwater County,405800,2319,0.55\r
MT,Sweet Grass County,330100,1615,0.36\r
MT,Teton County,264000,1987,0.72\r
MT,Toole County,218400,1908,0.66\r
MT,Treasure County,230300,1364,0.48\r
MT,Valley County,198400,2333,0.92\r
MT,Wheatland County,180800,1013,0.48\r
MT,Wibaux County,98600,598,0.59\r
MT,Yellowstone County,349500,2832,0.74\r
NE,Adams County,193100,2793,1.37\r
NE,Antelope County,130300,1608,1.10\r
NE,Arthur County,185900,1733,1.17\r
NE,Banner County,205700,2592,1.11\r
NE,Blaine County,116900,1333,0.94\r
NE,Boone County,173700,1781,1.03\r
NE,Box Butte County,166600,2516,1.37\r
NE,Boyd County,104000,1142,1.16\r
NE,Brown County,113900,1250,0.96\r
NE,Buffalo County,246400,3555,1.38\r
NE,Burt County,147000,1937,1.13\r
NE,Butler County,184200,2044,1.12\r
NE,Cass County,254900,3652,1.29\r
NE,Cedar County,185000,1848,1.03\r
NE,Chase County,165900,2131,1.02\r
NE,Cherry County,152200,1505,0.95\r
NE,Cheyenne County,139700,2301,1.54\r
NE,Clay County,155600,1870,1.18\r
NE,Colfax County,144700,1710,1.13\r
NE,Cuming County,178800,1784,1.13\r
NE,Custer County,157800,1838,1.03\r
NE,Dakota County,185700,2854,1.25\r
NE,Dawes County,150900,2183,1.21\r
NE,Dawson County,166200,2172,1.13\r
NE,Deuel County,100200,1431,1.33\r
NE,Dixon County,155900,1874,1.07\r
NE,Dodge County,208600,2643,1.32\r
NE,Douglas County,266100,4507,1.62\r
NE,Dundy County,143400,1146,0.90\r
NE,Fillmore County,151000,1491,1.20\r
NE,Franklin County,95600,1221,0.82\r
NE,Frontier County,149800,2101,1.41\r
NE,Furnas County,98400,1353,1.13\r
NE,Gage County,174000,2447,1.26\r
NE,Garden County,110400,1113,0.87\r
NE,Garfield County,176600,2383,1.11\r
NE,Gosper County,228500,2403,0.89\r
NE,Grant County,136700,929,0.74\r
NE,Greeley County,120000,1544,1.10\r
NE,Hall County,224600,3120,1.27\r
NE,Hamilton County,253700,2407,0.96\r
NE,Harlan County,145800,1876,1.04\r
NE,Hayes County,128100,1294,1.92\r
NE,Hitchcock County,96700,1130,1.11\r
NE,Holt County,165100,1828,1.06\r
NE,Hooker County,93800,979,0.90\r
NE,Howard County,209100,2429,1.06\r
NE,Jefferson County,129500,1886,1.32\r
NE,Johnson County,155500,2052,0.78\r
NE,Kearney County,223400,2740,0.97\r
NE,Keith County,168000,2369,1.19\r
NE,Keya Paha County,108800,1404,1.14\r
NE,Kimball County,109400,1828,1.28\r
NE,Knox County,127700,1472,1.07\r
NE,Lancaster County,275200,4204,1.43\r
NE,Lincoln County,189500,2788,1.42\r
NE,Logan County,175000,1712,0.45\r
NE,Loup County,182300,1295,0.84\r
NE,McPherson County,121600,1350,0.77\r
NE,Madison County,208500,2854,1.32\r
NE,Merrick County,175900,2280,1.02\r
NE,Morrill County,116100,1644,1.08\r
NE,Nance County,132000,1451,1.19\r
NE,Nemaha County,131700,1898,1.27\r
NE,Nuckolls County,96500,1133,0.83\r
NE,Otoe County,201600,2691,1.29\r
NE,Pawnee County,79400,1206,1.29\r
NE,Perkins County,157200,1574,0.95\r
NE,Phelps County,194900,2573,1.26\r
NE,Pierce County,196000,2234,1.22\r
NE,Platte County,223900,2885,1.26\r
NE,Polk County,189900,1888,0.93\r
NE,Red Willow County,159600,1879,1.16\r
NE,Richardson County,100300,1432,1.09\r
NE,Rock County,117500,1262,0.54\r
NE,Saline County,197400,2663,1.22\r
NE,Sarpy County,314100,5473,1.72\r
NE,Saunders County,271700,3531,1.21\r
NE,Scotts Bluff County,168500,2495,1.39\r
NE,Seward County,241300,2850,1.18\r
NE,Sheridan County,113400,1556,1.14\r
NE,Sherman County,152000,1764,1.18\r
NE,Sioux County,99300,1614,0.78\r
NE,Stanton County,195400,2471,1.19\r
NE,Thayer County,122800,1259,0.95\r
NE,Thomas County,109200,1364,0.79\r
NE,Thurston County,114600,1682,1.12\r
NE,Valley County,154600,2041,1.05\r
NE,Washington County,297600,4142,1.37\r
NE,Wayne County,221600,2486,1.20\r
NE,Webster County,117600,1707,1.32\r
NE,Wheeler County,146500,1164,0.98\r
NE,York County,189400,2263,1.10\r
NV,Churchill County,329900,1758,0.52\r
NV,Clark County,431000,2057,0.52\r
NV,Douglas County,615400,2750,0.45\r
NV,Elko County,301400,1492,0.56\r
NV,Esmeralda County,108900,669,0.52\r
NV,Eureka County,82600,511,0.34\r
NV,Humboldt County,278300,1372,0.56\r
NV,Lander County,213800,1366,0.73\r
NV,Lincoln County,219500,1126,0.54\r
NV,Lyon County,366100,1668,0.50\r
NV,Mineral County,156200,1157,0.73\r
NV,Nye County,290900,1316,0.51\r
NV,Pershing County,179500,1109,0.68\r
NV,Storey County,426400,1450,0.42\r
NV,Washoe County,539900,2385,0.46\r
NV,White Pine County,220000,1111,0.55\r
NV,Carson City,453000,1870,0.46\r
NH,Belknap County,374900,4924,1.21\r
NH,Carroll County,388900,3848,0.87\r
NH,Cheshire County,280100,6048,1.87\r
NH,Coos County,188900,3579,1.64\r
NH,Grafton County,344500,5925,1.52\r
NH,Hillsborough County,421100,6999,1.62\r
NH,Merrimack County,367600,6783,1.80\r
NH,Rockingham County,497500,7839,1.34\r
NH,Strafford County,362800,6708,1.76\r
NH,Sullivan County,268700,5756,1.77\r
NJ,Atlantic County,295000,6776,1.86\r
NJ,Burlington County,354000,7983,2.07\r
NJ,Camden County,287100,8134,2.47\r
NJ,Cape May County,434600,5306,0.93\r
NJ,Cumberland County,221400,5052,2.02\r
NJ,Gloucester County,310400,8055,2.40\r
NJ,Hudson County,539700,9555,1.56\r
NJ,Mercer County,377700,8909,2.15\r
NJ,Middlesex County,462900,9712,1.99\r
NJ,Ocean County,398400,6562,1.42\r
NJ,Salem County,239500,7018,2.19\r
NJ,Sussex County,369400,8568,2.20\r
NJ,Warren County,346500,8119,2.26\r
NM,Bernalillo County,292900,2629,0.85\r
NM,Catron County,167000,608,0.27\r
NM,Chaves County,156400,935,0.61\r
NM,Cibola County,125400,1003,0.47\r
NM,Colfax County,167200,867,0.51\r
NM,Curry County,171200,1017,0.64\r
NM,De Baca County,187500,1118,0.55\r
NM,Doña Ana County,220800,1480,0.64\r
NM,Eddy County,212600,1095,0.45\r
NM,Grant County,175600,808,0.38\r
NM,Guadalupe County,110000,526,0.55\r
NM,Harding County,70000,305,0.27\r
NM,Hidalgo County,111000,531,0.48\r
NM,Lea County,184000,879,0.52\r
NM,Lincoln County,233200,1246,0.54\r
NM,Los Alamos County,495800,2717,0.56\r
NM,Luna County,128000,687,0.55\r
NM,McKinley County,78700,1574,0.35\r
NM,Mora County,122600,885,0.50\r
NM,Otero County,162700,902,0.56\r
NM,Quay County,87200,532,0.54\r
NM,Rio Arriba County,243700,1021,0.22\r
NM,Roosevelt County,135800,616,0.60\r
NM,Sandoval County,313800,2296,0.66\r
NM,San Juan County,193800,1317,0.52\r
NM,San Miguel County,188500,1081,0.47\r
NM,Santa Fe County,446300,2152,0.45\r
NM,Sierra County,152600,789,0.57\r
NM,Socorro County,137500,838,0.58\r
NM,Taos County,382800,1129,0.34\r
NM,Torrance County,159700,719,0.45\r
NM,Union County,122700,859,0.30\r
NM,Valencia County,223000,1374,0.57\r
NY,Albany County,294600,5200,1.70\r
NY,Allegany County,101700,2968,2.37\r
NY,Bronx County,529500,5447,0.78\r
NY,Broome County,154900,3902,2.21\r
NY,Cattaraugus County,113100,2991,1.92\r
NY,Cayuga County,171000,3740,1.82\r
NY,Chautauqua County,127900,2901,1.99\r
NY,Chemung County,141100,3451,2.00\r
NY,Chenango County,137900,3120,2.05\r
NY,Clinton County,180600,3606,1.79\r
NY,Columbia County,347100,4852,1.21\r
NY,Cortland County,162100,4149,2.20\r
NY,Delaware County,183100,3145,1.39\r
NY,Dutchess County,400600,7562,1.72\r
NY,Erie County,233800,4622,1.72\r
NY,Essex County,211900,3119,1.35\r
NY,Franklin County,145400,2440,1.45\r
NY,Fulton County,163100,3364,1.62\r
NY,Genesee County,170500,4113,1.98\r
NY,Greene County,271600,4056,1.39\r
NY,Hamilton County,260200,2597,0.93\r
NY,Herkimer County,147700,3107,1.66\r
NY,Jefferson County,188200,2899,1.32\r
NY,Kings County,905000,6382,0.56\r
NY,Lewis County,166100,2688,1.39\r
NY,Livingston County,174600,4286,1.94\r
NY,Madison County,184600,4181,1.98\r
NY,Monroe County,213700,5616,2.41\r
NY,Montgomery County,157500,3872,2.15\r
NY,Niagara County,189800,4155,1.73\r
NY,Oneida County,182600,3690,1.73\r
NY,Onondaga County,200200,4880,2.22\r
NY,Ontario County,222900,4565,1.89\r
NY,Orange County,387900,8494,2.02\r
NY,Orleans County,140800,3823,2.23\r
NY,Oswego County,151700,3646,1.95\r
NY,Otsego County,179100,3041,1.54\r
NY,Queens County,723800,6297,0.75\r
NY,Rensselaer County,258400,5301,1.93\r
NY,Richmond County,675500,6247,0.88\r
NY,St. Lawrence County,121900,2844,1.93\r
NY,Saratoga County,348600,4875,1.27\r
NY,Schenectady County,235700,5568,2.12\r
NY,Schoharie County,192500,3914,1.88\r
NY,Schuyler County,171800,3390,1.68\r
NY,Seneca County,155400,3403,1.89\r
NY,Steuben County,137900,3386,2.12\r
NY,Sullivan County,249000,4969,1.81\r
NY,Tioga County,160800,3751,2.06\r
NY,Tompkins County,290900,6515,2.11\r
NY,Ulster County,352500,6238,1.62\r
NY,Warren County,267400,3936,1.28\r
NY,Washington County,196200,3946,1.73\r
NY,Wayne County,170000,4250,2.20\r
NY,Wyoming County,162300,3650,1.89\r
NY,Yates County,184700,3477,1.42\r
NC,Alamance County,241500,1494,0.66\r
NC,Alexander County,211800,1269,0.59\r
NC,Alleghany County,214800,1217,0.57\r
NC,Anson County,148600,1141,0.68\r
NC,Ashe County,243100,1190,0.46\r
NC,Avery County,265800,1010,0.37\r
NC,Beaufort County,192700,1300,0.58\r
NC,Bertie County,98500,778,0.62\r
NC,Bladen County,135100,1227,0.74\r
NC,Brunswick County,349800,1890,0.52\r
NC,Buncombe County,391800,2222,0.57\r
NC,Burke County,185400,1253,0.61\r
NC,Cabarrus County,354800,2586,0.74\r
NC,Caldwell County,192200,1150,0.61\r
NC,Camden County,337100,1952,0.51\r
NC,Carteret County,333300,1423,0.44\r
NC,Caswell County,164500,1140,0.67\r
NC,Catawba County,241600,1407,0.59\r
NC,Chatham County,446200,2847,0.62\r
NC,Cherokee County,232300,1064,0.45\r
NC,Chowan County,235800,1677,0.63\r
NC,Clay County,278400,1186,0.46\r
NC,Cleveland County,200000,1286,0.64\r
NC,Columbus County,146000,1120,0.73\r
NC,Craven County,231600,1450,0.65\r
NC,Cumberland County,199200,1850,0.87\r
NC,Currituck County,378800,1760,0.47\r
NC,Dare County,460400,2391,0.51\r
NC,Davidson County,219100,1320,0.55\r
NC,Davie County,253900,1595,0.61\r
NC,Duplin County,137400,950,0.68\r
NC,Durham County,389400,3092,0.81\r
NC,Edgecombe County,125100,1306,0.88\r
NC,Forsyth County,250400,1984,0.80\r
NC,Franklin County,284300,1834,0.70\r
NC,Gaston County,266000,1982,0.77\r
NC,Gates County,170800,1296,0.58\r
NC,Graham County,170600,979,0.49\r
NC,Granville County,247700,1664,0.61\r
NC,Greene County,117400,1041,0.78\r
NC,Guilford County,259900,2174,0.83\r
NC,Halifax County,106200,1216,0.90\r
NC,Harnett County,246200,1689,0.68\r
NC,Haywood County,279200,1583,0.53\r
NC,Henderson County,351400,1810,0.49\r
NC,Hertford County,119200,1168,0.86\r
NC,Hoke County,219300,1465,0.57\r
NC,Hyde County,124000,975,0.62\r
NC,Iredell County,321400,1952,0.58\r
NC,Jackson County,284700,976,0.31\r
NC,Johnston County,305600,1908,0.64\r
NC,Jones County,130300,964,0.69\r
NC,Lee County,240200,1785,0.76\r
NC,Lenoir County,120500,1015,0.74\r
NC,Lincoln County,321000,1856,0.61\r
NC,McDowell County,171100,911,0.49\r
NC,Macon County,251900,1074,0.39\r
NC,Madison County,284600,1362,0.48\r
NC,Martin County,109700,1168,0.94\r
NC,Mecklenburg County,406800,2890,0.69\r
NC,Mitchell County,220100,1141,0.54\r
NC,Montgomery County,161700,1037,0.58\r
NC,Moore County,351400,1849,0.57\r
NC,Nash County,191000,1362,0.66\r
NC,New Hanover County,387800,2105,0.55\r
NC,Northampton County,114500,1239,0.78\r
NC,Onslow County,236400,1502,0.64\r
NC,Orange County,459500,4162,0.96\r
NC,Pamlico County,216800,1218,0.59\r
NC,Pasquotank County,234600,1573,0.64\r
NC,Pender County,299000,1883,0.55\r
NC,Perquimans County,231700,1375,0.59\r
NC,Person County,213900,1328,0.68\r
NC,Pitt County,208900,1734,0.81\r
NC,Polk County,315000,1697,0.50\r
NC,Randolph County,197100,1324,0.67\r
NC,Richmond County,127800,1138,0.78\r
NC,Robeson County,94500,820,0.80\r
NC,Rockingham County,168600,1258,0.75\r
NC,Rowan County,238400,1554,0.67\r
NC,Rutherford County,201800,1178,0.62\r
NC,Sampson County,150700,1130,0.75\r
NC,Scotland County,114900,1068,0.67\r
NC,Stanly County,242400,1385,0.57\r
NC,Stokes County,196700,1179,0.59\r
NC,Surry County,177600,1071,0.59\r
NC,Swain County,207000,859,0.22\r
NC,Transylvania County,373600,1674,0.46\r
NC,Tyrrell County,164500,1331,0.63\r
NC,Union County,417300,2396,0.57\r
NC,Vance County,161500,1256,0.65\r
NC,Wake County,461300,3260,0.69\r
NC,Warren County,154200,1093,0.66\r
NC,Washington County,125900,1252,0.93\r
NC,Watauga County,358900,1386,0.42\r
NC,Wayne County,178700,1249,0.73\r
NC,Wilkes County,168800,1002,0.57\r
NC,Wilson County,186000,1471,0.80\r
NC,Yadkin County,181200,1220,0.59\r
NC,Yancey County,243100,1157,0.45\r
ND,Adams County,113200,1130,0.64\r
ND,Barnes County,173700,1796,0.86\r
ND,Benson County,90000,817,0.56\r
ND,Billings County,331000,1211,0.47\r
ND,Bottineau County,193200,1393,0.59\r
ND,Bowman County,164900,1199,0.61\r
ND,Burke County,158100,846,0.44\r
ND,Burleigh County,324000,2863,0.85\r
ND,Cass County,298000,3564,1.11\r
ND,Cavalier County,125800,1686,1.07\r
ND,Dickey County,162400,1488,0.90\r
ND,Divide County,167600,1006,0.75\r
ND,Dunn County,275000,1665,0.43\r
ND,Eddy County,124000,1237,0.67\r
ND,Emmons County,117200,1063,0.72\r
ND,Foster County,167500,1991,0.72\r
ND,Golden Valley County,123900,1104,0.64\r
ND,Grand Forks County,252700,2900,1.10\r
ND,Grant County,93200,845,0.60\r
ND,Griggs County,119300,1084,0.44\r
ND,Hettinger County,117300,1308,0.79\r
ND,Kidder County,156600,903,0.57\r
ND,LaMoure County,117200,1187,0.71\r
ND,Logan County,102000,1018,0.78\r
ND,McHenry County,151000,994,0.71\r
ND,McIntosh County,84200,913,0.87\r
ND,McKenzie County,349600,1491,0.43\r
ND,McLean County,227100,1724,0.71\r
ND,Mercer County,198500,2184,0.86\r
ND,Morton County,263900,2686,1.00\r
ND,Mountrail County,232700,1209,0.41\r
ND,Nelson County,139700,1044,0.61\r
ND,Oliver County,215700,1343,0.50\r
ND,Pembina County,119200,1205,0.82\r
ND,Pierce County,147300,1604,0.95\r
ND,Ramsey County,199300,1976,0.89\r
ND,Ransom County,193000,1959,0.91\r
ND,Renville County,166000,1128,0.66\r
ND,Richland County,183600,2066,1.01\r
ND,Rolette County,103800,977,0.33\r
ND,Sargent County,163200,1828,1.10\r
ND,Sheridan County,110300,774,0.57\r
ND,Sioux County,85400,420,0.26\r
ND,Slope County,170000,387,0.40\r
ND,Stark County,271700,2411,0.82\r
ND,Steele County,130700,1322,0.86\r
ND,Stutsman County,208400,2289,1.02\r
ND,Towner County,134800,1182,0.71\r
ND,Traill County,200700,2075,0.91\r
ND,Walsh County,132700,1421,0.92\r
ND,Ward County,267100,2859,1.04\r
ND,Wells County,114500,1119,0.85\r
ND,Williams County,284800,1939,0.68\r
OH,Adams County,164200,1356,0.83\r
OH,Allen County,165300,1847,1.06\r
OH,Ashland County,186800,1858,0.86\r
OH,Ashtabula County,159500,1928,1.12\r
OH,Athens County,185000,2167,1.16\r
OH,Auglaize County,189800,1828,0.94\r
OH,Belmont County,154900,1469,1.01\r
OH,Brown County,196200,1600,0.82\r
OH,Butler County,258500,3141,1.16\r
OH,Carroll County,183100,1725,0.79\r
OH,Champaign County,204000,2084,1.07\r
OH,Clark County,169900,2019,1.15\r
OH,Clermont County,266200,3333,1.26\r
OH,Clinton County,211900,1962,0.92\r
OH,Columbiana County,151600,1527,0.97\r
OH,Coshocton County,155500,1473,0.89\r
OH,Crawford County,136700,1622,1.11\r
OH,Cuyahoga County,195400,3910,1.89\r
OH,Darke County,173200,1584,0.86\r
OH,Defiance County,163200,1750,1.09\r
OH,Delaware County,445500,7132,1.60\r
OH,Erie County,199700,2428,1.16\r
OH,Fairfield County,298800,3289,1.15\r
OH,Fayette County,170700,1601,0.94\r
OH,Franklin County,288400,4244,1.53\r
OH,Fulton County,191000,2444,1.23\r
OH,Gallia County,155600,1418,0.93\r
OH,Geauga County,331100,4564,1.42\r
OH,Greene County,252200,4071,1.59\r
OH,Guernsey County,157700,1593,0.87\r
OH,Hamilton County,241900,3652,1.51\r
OH,Hancock County,204700,2046,0.96\r
OH,Hardin County,151200,1590,1.04\r
OH,Harrison County,121500,1279,0.92\r
OH,Henry County,168600,1970,1.11\r
OH,Highland County,168900,1533,0.78\r
OH,Hocking County,186400,1852,0.79\r
OH,Holmes County,267700,2888,0.89\r
OH,Huron County,166000,1751,0.92\r
OH,Jackson County,150700,1363,0.90\r
OH,Jefferson County,127800,1257,0.93\r
OH,Knox County,239400,2564,1.00\r
OH,Lake County,214100,3475,1.50\r
OH,Lawrence County,144000,1215,0.87\r
OH,Licking County,275200,3364,1.17\r
OH,Logan County,203200,2042,0.99\r
OH,Lorain County,223200,3055,1.37\r
OH,Lucas County,163900,2773,1.66\r
OH,Madison County,250100,2541,0.98\r
OH,Mahoning County,154700,2015,1.30\r
OH,Marion County,156800,1489,0.96\r
OH,Medina County,287000,3560,1.18\r
OH,Meigs County,119300,1238,0.86\r
OH,Mercer County,210600,2325,0.98\r
OH,Miami County,229100,2254,1.03\r
OH,Monroe County,142700,1176,0.80\r
OH,Montgomery County,180900,3127,1.73\r
OH,Morgan County,150900,1268,0.81\r
OH,Morrow County,222300,2359,1.09\r
OH,Muskingum County,182200,1649,0.88\r
OH,Noble County,163600,1180,0.64\r
OH,Ottawa County,219900,2378,1.01\r
OH,Paulding County,140800,1450,0.90\r
OH,Perry County,191100,1813,0.87\r
OH,Pickaway County,256800,2566,0.92\r
OH,Pike County,163800,1355,0.79\r
OH,Portage County,227000,2877,1.22\r
OH,Preble County,180900,1883,0.98\r
OH,Putnam County,201100,1943,0.92\r
OH,Richland County,164800,2061,1.19\r
OH,Ross County,171500,1708,0.97\r
OH,Sandusky County,160700,1659,1.06\r
OH,Scioto County,137900,1459,1.08\r
OH,Seneca County,154700,1599,0.96\r
OH,Shelby County,208100,1981,0.94\r
OH,Stark County,186400,2402,1.24\r
OH,Summit County,208700,3195,1.49\r
OH,Trumbull County,141800,1856,1.32\r
OH,Tuscarawas County,185400,1962,1.01\r
OH,Union County,344900,3947,1.33\r
OH,Van Wert County,152000,1387,0.92\r
OH,Vinton County,150000,1469,0.64\r
OH,Warren County,349400,4199,1.22\r
OH,Washington County,185600,1732,0.90\r
OH,Wayne County,222100,2602,1.07\r
OH,Williams County,150000,1577,1.13\r
OH,Wood County,227600,3059,1.36\r
OH,Wyandot County,163400,1410,0.85\r
OK,Adair County,117800,569,0.51\r
OK,Alfalfa County,101500,592,0.56\r
OK,Atoka County,157600,872,0.37\r
OK,Beaver County,130100,1020,0.76\r
OK,Beckham County,143500,1207,0.82\r
OK,Blaine County,126900,730,0.61\r
OK,Bryan County,174900,1118,0.58\r
OK,Caddo County,115700,626,0.55\r
OK,Canadian County,246200,2394,0.81\r
OK,Carter County,168500,1244,0.66\r
OK,Cherokee County,168500,911,0.49\r
OK,Choctaw County,126500,520,0.39\r
OK,Cimarron County,98600,395,0.51\r
OK,Cleveland County,235700,2360,0.92\r
OK,Coal County,115700,609,0.42\r
OK,Comanche County,163800,1449,0.68\r
OK,Cotton County,113900,840,0.77\r
OK,Craig County,150500,823,0.42\r
OK,Creek County,182100,1298,0.67\r
OK,Custer County,181500,1248,0.76\r
OK,Delaware County,175300,1051,0.51\r
OK,Dewey County,133600,689,0.65\r
OK,Ellis County,119100,877,0.59\r
OK,Garfield County,160100,1389,0.87\r
OK,Garvin County,147800,818,0.49\r
OK,Grady County,205800,1400,0.70\r
OK,Grant County,105700,513,0.57\r
OK,Greer County,109100,545,0.46\r
OK,Harmon County,79700,537,0.70\r
OK,Harper County,99200,634,0.70\r
OK,Haskell County,138800,598,0.41\r
OK,Hughes County,102000,615,0.54\r
OK,Jackson County,158400,941,0.64\r
OK,Jefferson County,82500,517,0.56\r
OK,Johnston County,116500,650,0.46\r
OK,Kay County,124700,821,0.66\r
OK,Kingfisher County,215800,1242,0.66\r
OK,Kiowa County,96100,560,0.61\r
OK,Latimer County,107900,567,0.49\r
OK,Le Flore County,135700,845,0.59\r
OK,Lincoln County,166500,935,0.38\r
OK,Logan County,246700,1914,0.72\r
OK,Love County,171000,1072,0.49\r
OK,McClain County,255900,2023,0.77\r
OK,McCurtain County,144500,528,0.35\r
OK,McIntosh County,146200,832,0.58\r
OK,Major County,149600,940,0.66\r
OK,Marshall County,164500,903,0.71\r
OK,Mayes County,188200,1222,0.60\r
OK,Murray County,159800,665,0.43\r
OK,Muskogee County,153200,1021,0.61\r
OK,Noble County,146400,1172,0.55\r
OK,Nowata County,137800,891,0.53\r
OK,Okfuskee County,115900,560,0.45\r
OK,Oklahoma County,222900,2155,0.92\r
OK,Okmulgee County,121200,796,0.68\r
OK,Osage County,182100,1248,0.69\r
OK,Ottawa County,123300,763,0.60\r
OK,Pawnee County,131500,876,0.59\r
OK,Payne County,223300,1903,0.77\r
OK,Pittsburg County,156900,788,0.52\r
OK,Pontotoc County,175400,1135,0.60\r
OK,Pottawatomie County,165400,1097,0.62\r
OK,Pushmataha County,132300,518,0.34\r
OK,Roger Mills County,157800,720,0.39\r
OK,Rogers County,240500,1806,0.71\r
OK,Seminole County,99500,613,0.57\r
OK,Sequoyah County,139400,761,0.53\r
OK,Stephens County,145300,990,0.68\r
OK,Texas County,163500,1131,0.91\r
OK,Tillman County,79800,500,0.66\r
OK,Tulsa County,230400,2227,0.98\r
OK,Wagoner County,234800,1858,0.70\r
OK,Washington County,173200,1558,0.87\r
OK,Washita County,118400,620,0.51\r
OK,Woods County,139600,803,0.63\r
OK,Woodward County,169000,973,0.60\r
OR,Baker County,285600,2239,0.70\r
OR,Benton County,513000,4884,0.93\r
OR,Clackamas County,611000,5171,0.84\r
OR,Clatsop County,468300,3236,0.66\r
OR,Columbia County,421600,3137,0.72\r
OR,Coos County,337800,2284,0.67\r
OR,Crook County,467000,2972,0.62\r
OR,Curry County,381300,1841,0.51\r
OR,Deschutes County,650900,3807,0.59\r
OR,Douglas County,310300,1895,0.61\r
OR,Gilliam County,189300,1904,0.79\r
OR,Grant County,229700,1674,0.41\r
OR,Harney County,242100,1943,0.71\r
OR,Hood River County,660000,3515,0.51\r
OR,Jackson County,430200,3174,0.73\r
OR,Jefferson County,374200,2591,0.62\r
OR,Josephine County,404300,2086,0.50\r
OR,Klamath County,280400,1752,0.63\r
OR,Lake County,219500,1563,0.58\r
OR,Lane County,430600,3536,0.78\r
OR,Lincoln County,410800,3322,0.75\r
OR,Linn County,376400,3261,0.73\r
OR,Malheur County,248900,1860,0.56\r
OR,Marion County,416400,3490,0.83\r
OR,Morrow County,240400,1946,0.72\r
OR,Multnomah County,552700,5301,1.02\r
OR,Polk County,454700,3634,0.76\r
OR,Sherman County,211800,1588,0.71\r
OR,Tillamook County,430200,2582,0.62\r
OR,Umatilla County,282600,2557,0.77\r
OR,Union County,294600,2446,0.68\r
OR,Wallowa County,394800,2270,0.49\r
OR,Wasco County,367400,2828,0.77\r
OR,Washington County,588000,4929,0.86\r
OR,Wheeler County,272400,1893,0.68\r
OR,Yamhill County,471700,3425,0.68\r
PA,Adams County,268500,3561,1.22\r
PA,Allegheny County,227600,3451,1.47\r
PA,Armstrong County,157300,2161,1.36\r
PA,Beaver County,190900,2704,1.33\r
PA,Bedford County,179000,1444,0.79\r
PA,Berks County,257300,4239,1.60\r
PA,Blair County,161100,1724,1.05\r
PA,Bradford County,187500,2044,1.04\r
PA,Bucks County,445700,5826,1.20\r
PA,Butler County,294200,2970,0.97\r
PA,Cambria County,121000,1492,1.19\r
PA,Cameron County,88900,1414,1.31\r
PA,Carbon County,211400,3088,1.44\r
PA,Centre County,323500,3386,1.04\r
PA,Chester County,485600,6308,1.22\r
PA,Clarion County,155700,1503,0.91\r
PA,Clearfield County,137000,1500,1.07\r
PA,Clinton County,175900,2046,1.08\r
PA,Columbia County,206200,2286,1.06\r
PA,Crawford County,153200,2064,1.24\r
PA,Cumberland County,277600,3254,1.11\r
PA,Dauphin County,236400,3198,1.28\r
PA,Delaware County,332200,6124,1.62\r
PA,Elk County,133600,1697,1.15\r
PA,Erie County,177000,2830,1.52\r
PA,Fayette County,143200,1607,1.08\r
PA,Forest County,115300,1145,0.83\r
PA,Franklin County,249800,2740,1.03\r
PA,Fulton County,208500,2120,0.90\r
PA,Greene County,153900,1960,1.11\r
PA,Huntingdon County,183200,1718,0.80\r
PA,Indiana County,152800,2297,1.33\r
PA,Jefferson County,139700,1402,0.85\r
PA,Juniata County,217000,2147,0.85\r
PA,Lackawanna County,201800,3012,1.40\r
PA,Lancaster County,301100,3975,1.20\r
PA,Lawrence County,147200,1967,1.25\r
PA,Lebanon County,242000,3310,1.23\r
PA,Lehigh County,300400,4651,1.42\r
PA,Luzerne County,174100,2530,1.35\r
PA,Lycoming County,202200,2649,1.24\r
PA,McKean County,104500,1660,1.13\r
PA,Mercer County,164000,1936,1.06\r
PA,Mifflin County,156700,2266,1.22\r
PA,Monroe County,267600,4447,1.62\r
PA,Montgomery County,436700,5875,1.29\r
PA,Montour County,248100,2507,0.92\r
PA,Northampton County,308600,4700,1.44\r
PA,Northumberland County,162400,1794,1.12\r
PA,Perry County,236400,2859,1.07\r
PA,Philadelphia County,243100,2003,0.85\r
PA,Pike County,272600,3542,1.24\r
PA,Potter County,153100,1857,0.98\r
PA,Schuylkill County,153000,2140,1.29\r
PA,Snyder County,215300,2388,1.02\r
PA,Somerset County,150600,1477,0.99\r
PA,Sullivan County,197100,2015,0.95\r
PA,Susquehanna County,216400,2365,0.91\r
PA,Tioga County,181100,2078,1.01\r
PA,Union County,240100,2744,1.18\r
PA,Venango County,119800,1520,1.22\r
PA,Warren County,127500,1687,1.12\r
PA,Washington County,228500,2485,1.10\r
PA,Wayne County,242100,3039,1.10\r
PA,Westmoreland County,203500,2501,1.20\r
PA,Wyoming County,215400,2817,1.24\r
PA,York County,248600,4006,1.54\r
RI,Bristol County,513800,6648,1.14\r
RI,Kent County,366100,4957,1.37\r
RI,Newport County,609700,5414,0.86\r
RI,Providence County,373600,4683,1.19\r
RI,Washington County,510800,5102,0.91\r
SC,Abbeville County,178800,782,0.42\r
SC,Aiken County,218000,897,0.47\r
SC,Allendale County,76200,669,0.50\r
SC,Anderson County,231900,1043,0.50\r
SC,Bamberg County,97800,811,0.71\r
SC,Barnwell County,106000,775,0.60\r
SC,Beaufort County,455600,2174,0.50\r
SC,Berkeley County,310300,1400,0.49\r
SC,Calhoun County,172100,704,0.36\r
SC,Charleston County,489100,1901,0.40\r
SC,Cherokee County,142000,614,0.50\r
SC,Chester County,158300,890,0.50\r
SC,Chesterfield County,116200,487,0.41\r
SC,Clarendon County,158000,883,0.52\r
SC,Colleton County,162500,900,0.54\r
SC,Darlington County,158200,652,0.46\r
SC,Dillon County,85400,452,0.44\r
SC,Dorchester County,329300,1851,0.60\r
SC,Edgefield County,202700,875,0.47\r
SC,Fairfield County,151200,776,0.44\r
SC,Florence County,177900,756,0.47\r
SC,Georgetown County,289500,1190,0.41\r
SC,Greenville County,299000,1512,0.51\r
SC,Greenwood County,180500,964,0.54\r
SC,Hampton County,112000,897,0.63\r
SC,Horry County,287700,944,0.38\r
SC,Jasper County,325500,1852,0.55\r
SC,Kershaw County,217100,1013,0.51\r
SC,Lancaster County,329900,1657,0.54\r
SC,Laurens County,170600,698,0.43\r
SC,Lee County,104600,599,0.49\r
SC,Lexington County,234500,1151,0.48\r
SC,McCormick County,168700,948,0.52\r
SC,Marion County,93200,436,0.44\r
SC,Marlboro County,82000,496,0.51\r
SC,Newberry County,173300,1154,0.53\r
SC,Oconee County,237100,899,0.38\r
SC,Orangeburg County,115800,749,0.58\r
SC,Pickens County,231900,866,0.43\r
SC,Richland County,242800,1637,0.64\r
SC,Saluda County,146500,747,0.43\r
SC,Spartanburg County,233300,1274,0.58\r
SC,Sumter County,165300,881,0.54\r
SC,Union County,103600,579,0.43\r
SC,Williamsburg County,104500,687,0.62\r
SC,York County,361300,1740,0.53\r
SD,Aurora County,151900,1574,0.97\r
SD,Beadle County,175100,1900,1.01\r
SD,Bennett County,156400,1535,0.92\r
SD,Bon Homme County,134100,1707,1.10\r
SD,Brookings County,264600,2981,1.11\r
SD,Brown County,221100,2598,1.07\r
SD,Brule County,216800,2071,0.82\r
SD,Buffalo County,117800,473,0.20\r
SD,Butte County,244600,2265,0.88\r
SD,Campbell County,115900,1368,1.03\r
SD,Charles Mix County,170600,1878,0.97\r
SD,Clark County,158400,1389,0.76\r
SD,Clay County,232300,2937,1.13\r
SD,Codington County,237700,2308,0.96\r
SD,Corson County,69800,1009,1.18\r
SD,Custer County,372100,2879,0.71\r
SD,Davison County,205800,2526,1.14\r
SD,Day County,173600,1693,0.78\r
SD,Deuel County,205900,1694,0.76\r
SD,Dewey County,69600,1050,0.95\r
SD,Douglas County,166900,1653,0.84\r
SD,Edmunds County,163300,1313,0.81\r
SD,Fall River County,193200,1940,1.03\r
SD,Faulk County,147500,916,0.75\r
SD,Grant County,171000,1557,0.92\r
SD,Gregory County,139900,1428,0.76\r
SD,Haakon County,164200,1489,0.74\r
SD,Hamlin County,208600,2313,1.02\r
SD,Hand County,159300,1413,0.80\r
SD,Hanson County,191200,1979,0.82\r
SD,Harding County,166100,1863,0.98\r
SD,Hughes County,242000,2659,1.03\r
SD,Hutchinson County,163000,1867,0.91\r
SD,Hyde County,181600,1743,1.03\r
SD,Jackson County,117300,760,0.69\r
SD,Jerauld County,150800,1265,0.83\r
SD,Jones County,139600,1313,0.99\r
SD,Kingsbury County,169500,1704,0.93\r
SD,Lake County,247600,2546,0.93\r
SD,Lawrence County,346500,2744,0.77\r
SD,Lincoln County,348300,3990,1.12\r
SD,Lyman County,165800,1506,0.96\r
SD,McCook County,230100,2444,0.92\r
SD,McPherson County,85600,1323,1.10\r
SD,Marshall County,156500,1359,0.67\r
SD,Meade County,310900,3129,0.91\r
SD,Mellette County,84100,825,0.62\r
SD,Miner County,142600,1306,0.70\r
SD,Minnehaha County,287600,3281,1.06\r
SD,Moody County,226500,2500,0.87\r
SD,Pennington County,302200,3265,1.00\r
SD,Perkins County,114600,1478,0.97\r
SD,Potter County,121300,1717,1.23\r
SD,Roberts County,154500,1492,0.69\r
SD,Sanborn County,135600,1586,0.59\r
SD,Spink County,123300,1584,0.98\r
SD,Stanley County,203500,2679,1.11\r
SD,Sully County,205400,1715,0.86\r
SD,Todd County,53900,975,0.74\r
SD,Tripp County,132900,1262,0.69\r
SD,Turner County,222900,2181,1.01\r
SD,Union County,301100,3317,1.12\r
SD,Walworth County,136600,1792,1.12\r
SD,Yankton County,225900,2388,0.99\r
SD,Ziebach County,99600,613,0.62\r
TN,Anderson County,239400,1289,0.58\r
TN,Bedford County,281200,1345,0.54\r
TN,Benton County,153600,738,0.42\r
TN,Bledsoe County,189400,688,0.44\r
TN,Blount County,320500,1453,0.48\r
TN,Bradley County,261900,1187,0.44\r
TN,Campbell County,186500,691,0.36\r
TN,Cannon County,252000,1073,0.41\r
TN,Carroll County,142400,821,0.50\r
TN,Carter County,168200,864,0.49\r
TN,Cheatham County,338700,1582,0.48\r
TN,Chester County,164400,856,0.51\r
TN,Claiborne County,159900,777,0.43\r
TN,Clay County,136400,769,0.42\r
TN,Cocke County,158100,898,0.49\r
TN,Coffee County,246800,1407,0.55\r
TN,Crockett County,158900,930,0.54\r
TN,Cumberland County,250500,730,0.29\r
TN,Davidson County,417400,2506,0.57\r
TN,Decatur County,139600,644,0.41\r
TN,DeKalb County,235500,824,0.34\r
TN,Dickson County,306400,1431,0.44\r
TN,Dyer County,166400,1047,0.56\r
TN,Fayette County,340800,1140,0.33\r
TN,Fentress County,168200,535,0.27\r
TN,Franklin County,236900,1246,0.48\r
TN,Gibson County,156900,1039,0.61\r
TN,Giles County,234300,989,0.45\r
TN,Grainger County,189200,901,0.41\r
TN,Greene County,207500,890,0.42\r
TN,Grundy County,154000,586,0.43\r
TN,Hamblen County,210900,862,0.37\r
TN,Hamilton County,312800,1925,0.62\r
TN,Hancock County,134500,599,0.42\r
TN,Hardeman County,121700,764,0.58\r
TN,Hardin County,160400,658,0.43\r
TN,Hawkins County,176300,956,0.53\r
TN,Haywood County,152400,952,0.60\r
TN,Henderson County,164800,794,0.37\r
TN,Henry County,160200,705,0.38\r
TN,Hickman County,224100,1038,0.42\r
TN,Houston County,172700,929,0.52\r
TN,Humphreys County,193400,921,0.41\r
TN,Jackson County,155500,710,0.38\r
TN,Jefferson County,229300,978,0.40\r
TN,Johnson County,178600,710,0.34\r
TN,Knox County,320900,1367,0.44\r
TN,Lake County,97900,653,0.72\r
TN,Lauderdale County,143200,844,0.67\r
TN,Lawrence County,194400,1021,0.47\r
TN,Lewis County,173400,824,0.32\r
TN,Lincoln County,229700,1038,0.41\r
TN,Loudon County,348000,1162,0.34\r
TN,McMinn County,211800,748,0.32\r
TN,McNairy County,161800,619,0.38\r
TN,Macon County,225700,874,0.25\r
TN,Madison County,211800,1185,0.60\r
TN,Marion County,195200,833,0.39\r
TN,Marshall County,279800,1346,0.43\r
TN,Maury County,355700,1588,0.43\r
TN,Meigs County,180000,693,0.85\r
TN,Monroe County,227500,934,0.39\r
TN,Montgomery County,280200,1697,0.61\r
TN,Moore County,285300,1288,0.42\r
TN,Morgan County,166300,871,0.41\r
TN,Obion County,133600,690,0.49\r
TN,Overton County,173200,669,0.36\r
TN,Perry County,126900,675,0.50\r
TN,Pickett County,178500,728,0.12\r
TN,Polk County,169900,856,0.45\r
TN,Putnam County,282500,1363,0.48\r
TN,Rhea County,206000,894,0.52\r
TN,Roane County,232900,1223,0.55\r
TN,Robertson County,335000,1577,0.44\r
TN,Rutherford County,382600,1839,0.48\r
TN,Scott County,124900,632,0.41\r
TN,Sequatchie County,232600,1051,0.41\r
TN,Sevier County,299000,824,0.31\r
TN,Shelby County,249100,2429,0.97\r
TN,Smith County,243800,1136,0.43\r
TN,Stewart County,204700,939,0.43\r
TN,Sullivan County,213300,1234,0.59\r
TN,Sumner County,393100,1987,0.46\r
TN,Tipton County,240600,1211,0.56\r
TN,Trousdale County,337600,1166,0.38\r
TN,Unicoi County,189600,994,0.49\r
TN,Union County,204000,752,0.27\r
TN,Van Buren County,159200,693,0.44\r
TN,Warren County,192900,805,0.43\r
TN,Washington County,249000,1302,0.56\r
TN,Wayne County,130700,635,0.39\r
TN,Weakley County,151200,729,0.44\r
TN,White County,207200,838,0.44\r
TN,Williamson County,751900,3004,0.37\r
TN,Wilson County,428000,1787,0.42\r
TX,Anderson County,185300,1702,0.91\r
TX,Andrews County,195700,2509,1.13\r
TX,Angelina County,163500,1775,1.13\r
TX,Aransas County,265400,2705,1.01\r
TX,Archer County,189100,2296,1.29\r
TX,Armstrong County,171500,2111,1.06\r
TX,Atascosa County,174800,2254,1.15\r
TX,Austin County,296900,3433,1.00\r
TX,Bailey County,105300,1601,0.74\r
TX,Bandera County,278400,2438,0.81\r
TX,Bastrop County,314800,4453,1.17\r
TX,Baylor County,103100,1288,0.54\r
TX,Bee County,111300,1615,1.25\r
TX,Bell County,241000,3476,1.21\r
TX,Bexar County,262200,4535,1.55\r
TX,Blanco County,483500,4510,1.02\r
TX,Borden County,108900,460,0.22\r
TX,Bosque County,200900,1959,0.86\r
TX,Bowie County,173000,2037,1.17\r
TX,Brazoria County,301600,5001,1.69\r
TX,Brazos County,296000,4568,1.38\r
TX,Brewster County,227000,2574,0.98\r
TX,Briscoe County,90300,981,0.74\r
TX,Brooks County,81000,1060,1.15\r
TX,Brown County,158900,1770,1.13\r
TX,Burleson County,191000,1816,1.01\r
TX,Burnet County,344000,3639,0.94\r
TX,Caldwell County,240500,3235,1.05\r
TX,Calhoun County,171200,2153,1.00\r
TX,Callahan County,145500,1318,0.78\r
TX,Cameron County,136500,2042,1.35\r
TX,Camp County,173100,1901,0.98\r
TX,Carson County,143000,1705,1.36\r
TX,Cass County,146400,1375,0.67\r
TX,Castro County,95000,876,1.20\r
TX,Chambers County,329500,3474,1.01\r
TX,Cherokee County,169300,1963,0.95\r
TX,Childress County,125400,1496,1.40\r
TX,Clay County,171500,2182,1.01\r
TX,Cochran County,53200,583,1.01\r
TX,Coke County,117900,1372,0.94\r
TX,Coleman County,92500,1252,0.94\r
TX,Collin County,475600,7521,1.48\r
TX,Collingsworth County,104000,1314,0.91\r
TX,Colorado County,209800,2204,0.77\r
TX,Comal County,427200,4833,1.04\r
TX,Comanche County,155600,2096,0.98\r
TX,Concho County,107400,1799,0.99\r
TX,Cooke County,240400,2864,1.06\r
TX,Coryell County,195300,2654,1.00\r
TX,Cottle County,59300,680,1.15\r
TX,Crane County,129400,1346,0.95\r
TX,Crosby County,80900,1480,1.16\r
TX,Culberson County,79300,769,1.14\r
TX,Dallam County,151400,1736,1.20\r
TX,Dallas County,303000,4798,1.45\r
TX,Dawson County,103400,1677,1.46\r
TX,Deaf Smith County,121300,1801,1.45\r
TX,Delta County,164300,1563,1.16\r
TX,Denton County,437200,7055,1.46\r
TX,DeWitt County,170900,1469,0.86\r
TX,Dickens County,65300,939,0.92\r
TX,Dimmit County,85500,1223,0.82\r
TX,Donley County,96400,1117,0.76\r
TX,Duval County,89400,1148,0.99\r
TX,Eastland County,134800,1459,0.99\r
TX,Ector County,200200,2538,1.27\r
TX,Ellis County,348600,4697,1.24\r
TX,El Paso County,180400,3660,1.80\r
TX,Erath County,269100,2887,0.88\r
TX,Falls County,110900,1522,0.97\r
TX,Fannin County,233700,2529,0.86\r
TX,Fayette County,293900,2611,0.73\r
TX,Fisher County,78600,1359,1.01\r
TX,Floyd County,89600,1107,1.45\r
TX,Foard County,70700,790,1.34\r
TX,Fort Bend County,374500,6965,1.77\r
TX,Franklin County,226300,2023,0.81\r
TX,Freestone County,168000,1580,0.98\r
TX,Frio County,107700,1670,1.33\r
TX,Gaines County,200700,3142,1.50\r
TX,Galveston County,314600,4442,1.40\r
TX,Garza County,77800,1220,1.33\r
TX,Gillespie County,460700,4496,0.83\r
TX,Glasscock County,245200,1346,0.60\r
TX,Goliad County,192500,1812,0.95\r
TX,Gonzales County,159100,2084,0.91\r
TX,Gray County,102900,1408,1.44\r
TX,Grayson County,248400,3146,1.23\r
TX,Gregg County,203400,2368,1.16\r
TX,Grimes County,237400,2414,0.90\r
TX,Guadalupe County,304400,4343,1.19\r
TX,Hale County,116500,1525,1.30\r
TX,Hall County,86100,1086,1.18\r
TX,Hamilton County,147700,1863,0.81\r
TX,Hansford County,124800,2261,1.43\r
TX,Hardeman County,81900,848,0.86\r
TX,Hardin County,205700,2238,1.16\r
TX,Harris County,276600,4489,1.50\r
TX,Harrison County,180400,1758,0.96\r
TX,Hartley County,262500,2645,1.08\r
TX,Haskell County,98700,1140,0.96\r
TX,Hays County,399800,6649,1.40\r
TX,Hemphill County,205700,2390,1.24\r
TX,Henderson County,211300,1991,0.98\r
TX,Hidalgo County,140900,2279,1.63\r
TX,Hill County,179200,2078,1.05\r
TX,Hockley County,127000,1760,0.94\r
TX,Hood County,306400,3217,0.97\r
TX,Hopkins County,221100,2221,0.68\r
TX,Houston County,164900,1387,0.75\r
TX,Howard County,155600,1480,1.11\r
TX,Hudspeth County,64000,801,0.95\r
TX,Hunt County,241700,3002,1.18\r
TX,Hutchinson County,119100,1602,1.45\r
TX,Irion County,204400,1424,1.17\r
TX,Jack County,251200,2453,0.84\r
TX,Jackson County,203900,2085,1.06\r
TX,Jasper County,136400,1326,0.89\r
TX,Jeff Davis County,226200,1365,0.51\r
TX,Jefferson County,169500,2600,1.50\r
TX,Jim Hogg County,129400,1258,1.34\r
TX,Jim Wells County,123600,1426,1.21\r
TX,Johnson County,285900,3557,1.19\r
TX,Jones County,96500,1535,1.20\r
TX,Karnes County,149000,1392,0.61\r
TX,Kaufman County,320900,5377,1.49\r
TX,Kendall County,512700,5656,1.00\r
TX,Kent County,122200,835,0.52\r
TX,Kerr County,321200,3103,0.89\r
TX,Kimble County,201300,2559,0.88\r
TX,Kinney County,82000,1158,1.25\r
TX,Kleberg County,161300,2369,1.44\r
TX,Knox County,77300,1237,1.54\r
TX,Lamar County,200700,1748,0.88\r
TX,Lamb County,82400,919,1.12\r
TX,Lampasas County,250400,2929,0.76\r
TX,La Salle County,97800,1434,1.26\r
TX,Lavaca County,228300,2041,0.76\r
TX,Lee County,267800,2584,0.88\r
TX,Leon County,186400,1283,0.62\r
TX,Liberty County,181700,2133,1.20\r
TX,Limestone County,164200,1953,0.94\r
TX,Lipscomb County,124300,1748,1.35\r
TX,Live Oak County,159200,1525,0.75\r
TX,Llano County,356500,2658,0.68\r
TX,Lubbock County,214100,3241,1.50\r
TX,Lynn County,147300,2604,1.33\r
TX,McCulloch County,150500,1494,1.05\r
TX,McLennan County,243600,3471,1.36\r
TX,McMullen County,97100,400,0.84\r
TX,Madison County,176200,1726,0.96\r
TX,Marion County,101500,749,0.90\r
TX,Martin County,174800,1587,0.72\r
TX,Mason County,293600,2461,0.64\r
TX,Matagorda County,172900,2328,1.22\r
TX,Maverick County,158700,1976,1.33\r
TX,Medina County,239600,3165,1.23\r
TX,Menard County,108500,2111,1.13\r
TX,Midland County,312700,3832,1.19\r
TX,Milam County,189800,1875,0.92\r
TX,Mills County,223700,1740,0.67\r
TX,Mitchell County,85800,1599,1.68\r
TX,Montague County,206400,1902,0.88\r
TX,Montgomery County,346200,5268,1.44\r
TX,Moore County,152600,1985,1.35\r
TX,Morris County,120400,1329,0.96\r
TX,Motley County,88000,904,0.96\r
TX,Nacogdoches County,169200,1399,0.86\r
TX,Navarro County,172600,2075,1.05\r
TX,Newton County,103100,846,0.87\r
TX,Nolan County,96300,1475,1.40\r
TX,Nueces County,208800,3330,1.40\r
TX,Ochiltree County,134400,1906,1.44\r
TX,Oldham County,162800,1780,1.14\r
TX,Orange County,173400,2152,1.23\r
TX,Palo Pinto County,198000,2204,1.07\r
TX,Panola County,158100,1242,0.88\r
TX,Parker County,375900,5249,1.27\r
TX,Parmer County,146700,1872,1.24\r
TX,Pecos County,165700,1707,0.80\r
TX,Polk County,184800,1661,0.92\r
TX,Potter County,147300,2145,1.41\r
TX,Presidio County,121300,1506,1.02\r
TX,Rains County,241100,2458,1.12\r
TX,Randall County,238800,3610,1.37\r
TX,Reagan County,171500,1579,0.86\r
TX,Real County,112500,1207,0.71\r
TX,Red River County,121500,1224,0.74\r
TX,Reeves County,118000,1271,0.97\r
TX,Refugio County,99000,1458,1.09\r
TX,Roberts County,161500,1786,0.93\r
TX,Robertson County,185900,1882,0.69\r
TX,Rockwall County,415500,6396,1.42\r
TX,Runnels County,109300,1498,1.38\r
TX,Rusk County,171300,1793,0.91\r
TX,Sabine County,153100,1260,0.79\r
TX,San Augustine County,99900,676,0.52\r
TX,San Jacinto County,209300,2066,0.94\r
TX,San Patricio County,192400,2866,1.31\r
TX,San Saba County,168700,1513,0.58\r
TX,Schleicher County,122700,1532,1.06\r
TX,Scurry County,113800,1445,1.36\r
TX,Shackelford County,174800,2004,1.20\r
TX,Shelby County,101500,1024,0.64\r
TX,Sherman County,146900,2531,1.59\r
TX,Smith County,240700,2804,1.15\r
TX,Somervell County,289500,2634,0.65\r
TX,Starr County,95100,1083,1.22\r
TX,Stephens County,110200,1633,1.14\r
TX,Sterling County,147000,1894,0.89\r
TX,Stonewall County,48600,872,1.46\r
TX,Sutton County,155700,1907,1.59\r
TX,Swisher County,86300,1487,1.39\r
TX,Tarrant County,323900,5334,1.54\r
TX,Taylor County,198600,2728,1.25\r
TX,Terrell County,137500,1259,0.96\r
TX,Terry County,105400,1779,1.45\r
TX,Throckmorton County,89500,1148,1.00\r
TX,Titus County,174000,2096,1.10\r
TX,Tom Green County,197000,2532,1.29\r
TX,Travis County,523000,7727,1.31\r
TX,Trinity County,119500,1264,0.98\r
TX,Tyler County,157300,1404,0.97\r
TX,Upshur County,167800,1993,1.09\r
TX,Upton County,109000,1177,1.07\r
TX,Uvalde County,150800,2173,1.16\r
TX,Val Verde County,164600,2354,1.31\r
TX,Van Zandt County,222100,2298,0.84\r
TX,Victoria County,209900,3061,1.42\r
TX,Walker County,226900,2669,1.06\r
TX,Waller County,318700,4046,1.27\r
TX,Ward County,150700,965,0.33\r
TX,Washington County,288100,3143,0.79\r
TX,Webb County,189900,3421,1.58\r
TX,Wharton County,189900,2881,1.31\r
TX,Wheeler County,106100,1470,1.44\r
TX,Wichita County,153700,2522,1.55\r
TX,Wilbarger County,89400,1432,1.48\r
TX,Willacy County,73600,1240,1.46\r
TX,Williamson County,447000,7205,1.50\r
TX,Wilson County,321300,3928,1.20\r
TX,Winkler County,148200,1119,0.76\r
TX,Wise County,304900,3466,1.09\r
TX,Wood County,216500,1900,0.73\r
TX,Yoakum County,182600,1715,1.12\r
TX,Young County,175800,1957,1.18\r
TX,Zapata County,97100,920,0.69\r
TX,Zavala County,98800,1512,1.30\r
UT,Beaver County,283700,1142,0.36\r
UT,Box Elder County,403600,1966,0.47\r
UT,Cache County,444400,2011,0.46\r
UT,Carbon County,228500,1394,0.62\r
UT,Daggett County,282300,1304,0.53\r
UT,Davis County,505500,2665,0.51\r
UT,Duchesne County,283700,1742,0.56\r
UT,Emery County,218700,1350,0.62\r
UT,Garfield County,318100,1127,0.27\r
UT,Grand County,538700,2215,0.40\r
UT,Iron County,379000,1558,0.43\r
UT,Juab County,425400,1914,0.37\r
UT,Kane County,410900,1630,0.41\r
UT,Millard County,284700,1454,0.50\r
UT,Morgan County,654900,3411,0.52\r
UT,Piute County,264800,939,0.32\r
UT,Rich County,334600,859,0.34\r
UT,Salt Lake County,525700,2836,0.50\r
UT,San Juan County,224200,1788,0.39\r
UT,Sanpete County,347200,1619,0.47\r
UT,Sevier County,311200,1683,0.49\r
UT,Summit County,1067700,3701,0.32\r
UT,Tooele County,431600,2460,0.54\r
UT,Uintah County,298600,1523,0.49\r
UT,Utah County,538700,2370,0.43\r
UT,Wasatch County,787300,3624,0.49\r
UT,Washington County,510700,2158,0.41\r
UT,Wayne County,411800,1394,0.38\r
UT,Weber County,426700,2557,0.56\r
VT,Addison County,361200,5690,1.47\r
VT,Bennington County,279900,4580,1.50\r
VT,Caledonia County,227900,4022,1.61\r
VT,Chittenden County,439200,6617,1.44\r
VT,Essex County,172500,3035,1.45\r
VT,Franklin County,306700,4332,1.40\r
VT,Grand Isle County,394100,5195,1.33\r
VT,Lamoille County,304700,4785,1.39\r
VT,Orange County,271300,4516,1.53\r
VT,Orleans County,223400,3692,1.43\r
VT,Rutland County,229400,4154,1.65\r
VT,Washington County,315000,5498,1.64\r
VT,Windham County,279600,5062,1.60\r
VT,Windsor County,296400,5458,1.64\r
VA,Accomack County,204300,985,0.50\r
VA,Albemarle County,495400,3719,0.73\r
VA,Alleghany County,125800,1000,0.68\r
VA,Amelia County,282400,1079,0.43\r
VA,Amherst County,212400,975,0.47\r
VA,Appomattox County,207600,1073,0.52\r
VA,Arlington County,895000,8153,0.85\r
VA,Augusta County,306100,1446,0.47\r
VA,Bath County,206700,797,0.43\r
VA,Bedford County,297400,1285,0.43\r
VA,Bland County,152100,846,0.55\r
VA,Botetourt County,289200,1862,0.60\r
VA,Brunswick County,142700,820,0.40\r
VA,Buchanan County,94900,413,0.48\r
VA,Buckingham County,173400,906,0.48\r
VA,Campbell County,211600,950,0.46\r
VA,Caroline County,307700,1597,0.50\r
VA,Carroll County,156500,834,0.54\r
VA,Charles City County,241400,1343,0.59\r
VA,Charlotte County,144100,756,0.50\r
VA,Chesterfield County,366000,2773,0.75\r
VA,Clarke County,550100,2657,0.59\r
VA,Craig County,189000,1064,0.58\r
VA,Culpeper County,409200,2141,0.50\r
VA,Cumberland County,239300,1361,0.53\r
VA,Dickenson County,102700,480,0.51\r
VA,Dinwiddie County,257800,1409,0.58\r
VA,Essex County,238100,1348,0.58\r
VA,Fairfax County,732800,7368,0.95\r
VA,Fauquier County,573700,4320,0.67\r
VA,Floyd County,225400,1245,0.46\r
VA,Fluvanna County,314100,1967,0.65\r
VA,Franklin County,240400,1196,0.50\r
VA,Frederick County,386000,1846,0.50\r
VA,Giles County,151100,928,0.54\r
VA,Gloucester County,331000,1878,0.56\r
VA,Goochland County,500600,2496,0.52\r
VA,Grayson County,150100,843,0.62\r
VA,Greene County,343300,2086,0.61\r
VA,Greensville County,159400,855,0.60\r
VA,Halifax County,155700,721,0.50\r
VA,Hanover County,400400,2627,0.66\r
VA,Henrico County,359200,2565,0.68\r
VA,Henry County,134800,637,0.48\r
VA,Highland County,200000,1135,0.69\r
VA,Isle of Wight County,356500,2510,0.72\r
VA,James City County,447200,2901,0.61\r
VA,King and Queen County,231600,1209,0.45\r
VA,King George County,428300,2254,0.55\r
VA,King William County,315700,1729,0.61\r
VA,Lancaster County,327000,1558,0.49\r
VA,Lee County,98900,595,0.61\r
VA,Loudoun County,743800,6325,0.80\r
VA,Louisa County,315300,1883,0.63\r
VA,Lunenburg County,150100,578,0.40\r
VA,Madison County,370300,1968,0.49\r
VA,Mathews County,360900,1547,0.49\r
VA,Mecklenburg County,192600,859,0.50\r
VA,Middlesex County,352200,1778,0.51\r
VA,Montgomery County,304600,2249,0.82\r
VA,Nelson County,321700,1622,0.56\r
VA,New Kent County,393600,2503,0.60\r
VA,Northampton County,316200,1807,0.66\r
VA,Northumberland County,346800,1645,0.46\r
VA,Nottoway County,167500,761,0.43\r
VA,Orange County,364200,1997,0.59\r
VA,Page County,233200,1497,0.49\r
VA,Patrick County,153400,845,0.58\r
VA,Pittsylvania County,161400,948,0.57\r
VA,Powhatan County,416000,2448,0.59\r
VA,Prince Edward County,216600,921,0.52\r
VA,Prince George County,293400,2184,0.69\r
VA,Prince William County,530100,4999,0.85\r
VA,Pulaski County,191700,1202,0.63\r
VA,Rappahannock County,506400,2505,0.49\r
VA,Richmond County,231500,1290,0.50\r
VA,Roanoke County,286000,2436,0.79\r
VA,Rockbridge County,248800,1492,0.59\r
VA,Rockingham County,313000,1645,0.55\r
VA,Russell County,120600,576,0.48\r
VA,Scott County,143000,885,0.68\r
VA,Shenandoah County,294900,1528,0.53\r
VA,Smyth County,139600,805,0.54\r
VA,Southampton County,216200,1418,0.76\r
VA,Spotsylvania County,404900,2347,0.56\r
VA,Stafford County,485100,3410,0.67\r
VA,Surry County,238800,1651,0.67\r
VA,Sussex County,183800,1078,0.56\r
VA,Tazewell County,118300,728,0.61\r
VA,Warren County,348400,1819,0.52\r
VA,Washington County,214000,1065,0.50\r
VA,Westmoreland County,269600,1628,0.62\r
VA,Wise County,118600,693,0.59\r
VA,Wythe County,171200,900,0.52\r
VA,York County,433200,2794,0.63\r
VA,Alexandria city,735100,7024,0.92\r
VA,Bristol city,184100,1387,0.72\r
VA,Buena Vista city,156200,1421,0.88\r
VA,Charlottesville city,486700,3915,0.82\r
VA,Chesapeake city,378400,3108,0.78\r
VA,Colonial Heights city,246600,2071,0.75\r
VA,Covington city,83500,681,0.86\r
VA,Danville city,119100,774,0.62\r
VA,Emporia city,148500,1171,0.70\r
VA,Fairfax city,722600,6515,0.85\r
VA,Franklin city,256600,1821,0.81\r
VA,Fredericksburg city,483700,2907,0.65\r
VA,Galax city,141300,1072,0.52\r
VA,Hampton city,245700,2327,0.97\r
VA,Harrisonburg city,299100,2281,0.74\r
VA,Hopewell city,181600,1564,0.88\r
VA,Lexington city,275200,2224,0.85\r
VA,Lynchburg city,229800,1804,0.81\r
VA,Manassas city,449900,4923,0.99\r
VA,Manassas Park city,395900,4636,1.08\r
VA,Martinsville city,98400,760,0.81\r
VA,Newport News city,260600,2634,0.94\r
VA,Norfolk city,289900,2890,0.91\r
VA,Norton city,110000,800,0.85\r
VA,Petersburg city,189000,1523,0.87\r
VA,Poquoson city,400300,3690,0.90\r
VA,Portsmouth city,246900,2557,0.95\r
VA,Radford city,220700,1581,0.70\r
VA,Richmond city,353000,3150,0.90\r
VA,Roanoke city,190500,1893,0.95\r
VA,Salem city,258600,2316,0.82\r
VA,Staunton city,259200,1818,0.60\r
VA,Suffolk city,347400,3229,0.87\r
VA,Virginia Beach city,382500,3061,0.78\r
VA,Waynesboro city,245500,1639,0.66\r
VA,Williamsburg city,428100,2518,0.61\r
VA,Winchester city,343000,2591,0.74\r
WA,Adams County,273300,2147,0.72\r
WA,Asotin County,325600,2340,0.72\r
WA,Benton County,407800,3163,0.76\r
WA,Chelan County,490100,3503,0.65\r
WA,Clallam County,421800,3050,0.68\r
WA,Clark County,522900,4290,0.77\r
WA,Columbia County,271200,2303,0.74\r
WA,Cowlitz County,397500,3245,0.81\r
WA,Douglas County,432500,3319,0.76\r
WA,Ferry County,283400,1801,0.57\r
WA,Franklin County,379300,2750,0.74\r
WA,Garfield County,239200,1574,0.96\r
WA,Grant County,299500,2339,0.74\r
WA,Grays Harbor County,314000,2512,0.71\r
WA,Island County,593300,3999,0.66\r
WA,Jefferson County,535000,3818,0.65\r
WA,King County,859900,7114,0.76\r
WA,Kitsap County,555100,4279,0.72\r
WA,Kittitas County,497400,3552,0.66\r
WA,Klickitat County,425300,2639,0.62\r
WA,Lewis County,385800,2581,0.68\r
WA,Lincoln County,292800,1744,0.60\r
WA,Mason County,411800,3006,0.72\r
WA,Okanogan County,299800,2281,0.64\r
WA,Pacific County,334800,2395,0.71\r
WA,Pend Oreille County,367900,2142,0.56\r
WA,Pierce County,526600,4770,0.85\r
WA,San Juan County,799200,4253,0.53\r
WA,Skagit County,545100,4308,0.75\r
WA,Skamania County,529500,3532,0.56\r
WA,Snohomish County,696000,5364,0.72\r
WA,Spokane County,410700,3434,0.78\r
WA,Stevens County,350600,2065,0.61\r
WA,Thurston County,480300,4209,0.82\r
WA,Wahkiakum County,396800,2392,0.59\r
WA,Walla Walla County,408900,3492,0.85\r
WA,Whatcom County,585800,4087,0.68\r
WA,Whitman County,359600,2691,0.77\r
WA,Yakima County,310100,2463,0.79\r
WV,Barbour County,131900,562,0.36\r
WV,Berkeley County,266300,1398,0.53\r
WV,Boone County,93100,620,0.51\r
WV,Braxton County,117900,535,0.39\r
WV,Brooke County,141500,746,0.55\r
WV,Cabell County,164400,992,0.62\r
WV,Calhoun County,100500,426,0.29\r
WV,Clay County,109100,377,0.59\r
WV,Doddridge County,160800,808,0.48\r
WV,Fayette County,105800,676,0.55\r
WV,Gilmer County,83800,410,0.47\r
WV,Grant County,175100,540,0.33\r
WV,Greenbrier County,149000,663,0.44\r
WV,Hampshire County,219200,836,0.29\r
WV,Hancock County,130800,826,0.56\r
WV,Hardy County,166300,575,0.29\r
WV,Harrison County,166200,908,0.56\r
WV,Jackson County,157200,834,0.52\r
WV,Jefferson County,350800,1857,0.52\r
WV,Kanawha County,147300,964,0.63\r
WV,Lewis County,151800,692,0.42\r
WV,Lincoln County,105300,538,0.41\r
WV,Logan County,103400,576,0.43\r
WV,McDowell County,50000,337,0.40\r
WV,Marion County,166700,978,0.61\r
WV,Marshall County,149800,680,0.50\r
WV,Mason County,120300,706,0.41\r
WV,Mercer County,121700,656,0.48\r
WV,Mineral County,180400,818,0.43\r
WV,Mingo County,90500,423,0.40\r
WV,Monongalia County,267700,1248,0.45\r
WV,Monroe County,156300,725,0.53\r
WV,Morgan County,240600,1125,0.40\r
WV,Nicholas County,121600,554,0.41\r
WV,Ohio County,166000,999,0.61\r
WV,Pendleton County,183800,633,0.32\r
WV,Pleasants County,151000,819,0.62\r
WV,Pocahontas County,152400,462,0.35\r
WV,Preston County,162800,793,0.46\r
WV,Putnam County,223300,1311,0.59\r
WV,Raleigh County,150900,754,0.49\r
WV,Randolph County,144800,559,0.39\r
WV,Ritchie County,115900,763,0.48\r
WV,Roane County,122100,537,0.31\r
WV,Summers County,140100,439,0.40\r
WV,Taylor County,148800,797,0.44\r
WV,Tucker County,154800,575,0.34\r
WV,Tyler County,121300,689,0.52\r
WV,Upshur County,170800,717,0.39\r
WV,Wayne County,127100,594,0.48\r
WV,Webster County,76100,303,0.31\r
WV,Wetzel County,107900,721,0.57\r
WV,Wirt County,115800,597,0.47\r
WV,Wood County,158500,941,0.55\r
WV,Wyoming County,82900,369,0.38\r
WI,Adams County,200800,2407,1.21\r
WI,Ashland County,170300,2413,1.30\r
WI,Barron County,216600,2843,1.22\r
WI,Bayfield County,240800,2425,0.92\r
WI,Brown County,266000,3663,1.30\r
WI,Buffalo County,213300,2808,1.04\r
WI,Burnett County,231300,2140,0.88\r
WI,Calumet County,274200,3877,1.35\r
WI,Chippewa County,257900,2798,0.98\r
WI,Clark County,172800,2505,1.20\r
WI,Columbia County,283200,3855,1.27\r
WI,Crawford County,183400,2861,1.12\r
WI,Dane County,394800,6420,1.57\r
WI,Dodge County,231900,3422,1.22\r
WI,Door County,342600,3486,0.97\r
WI,Douglas County,205800,2599,1.13\r
WI,Dunn County,243200,3380,1.25\r
WI,Eau Claire County,261000,3514,1.27\r
WI,Florence County,173200,2096,1.25\r
WI,Fond du Lac County,222800,3365,1.35\r
WI,Forest County,185000,1988,0.90\r
WI,Grant County,200700,2729,1.20\r
WI,Green County,250200,4003,1.41\r
WI,Green Lake County,215400,2718,1.08\r
WI,Iowa County,265000,4038,1.31\r
WI,Iron County,165900,1768,0.98\r
WI,Jackson County,196100,2725,1.16\r
WI,Jefferson County,274100,4005,1.22\r
WI,Juneau County,177700,2605,1.27\r
WI,Kenosha County,265500,4179,1.42\r
WI,Kewaunee County,222200,3190,1.27\r
WI,La Crosse County,257000,3947,1.46\r
WI,Lafayette County,194500,3053,1.24\r
WI,Langlade County,158200,1972,1.07\r
WI,Lincoln County,192700,2549,1.16\r
WI,Manitowoc County,186900,2695,1.31\r
WI,Marathon County,219600,3218,1.35\r
WI,Marinette County,158600,1907,1.11\r
WI,Marquette County,210400,2659,1.15\r
WI,Menominee County,110200,3926,1.07\r
WI,Milwaukee County,230700,4444,1.82\r
WI,Monroe County,210000,2826,1.25\r
WI,Oconto County,231400,2727,1.05\r
WI,Oneida County,238400,2123,0.84\r
WI,Outagamie County,267300,3668,1.34\r
WI,Ozaukee County,390200,4631,1.17\r
WI,Pepin County,214800,2922,1.17\r
WI,Pierce County,333700,4551,1.30\r
WI,Polk County,271900,3075,1.07\r
WI,Portage County,243100,3492,1.28\r
WI,Price County,162500,2150,1.17\r
WI,Racine County,251400,4099,1.44\r
WI,Richland County,197500,2735,1.09\r
WI,Rock County,231600,3703,1.49\r
WI,Rusk County,163400,1834,1.03\r
WI,St. Croix County,377700,4420,1.10\r
WI,Sauk County,258600,3755,1.23\r
WI,Sawyer County,236200,1897,0.77\r
WI,Shawano County,194000,2644,1.19\r
WI,Sheboygan County,232700,3236,1.23\r
WI,Taylor County,197100,2748,1.30\r
WI,Trempealeau County,216700,3372,1.32\r
WI,Vernon County,223800,2978,1.14\r
WI,Vilas County,300000,2197,0.69\r
WI,Walworth County,302700,4036,1.17\r
WI,Washburn County,226100,2377,0.98\r
WI,Washington County,344800,3802,1.06\r
WI,Waukesha County,398200,4554,1.11\r
WI,Waupaca County,211400,2924,1.26\r
WI,Waushara County,203100,2464,1.11\r
WI,Winnebago County,225800,3679,1.43\r
WI,Wood County,175600,2697,1.36\r
WY,Albany County,333000,1925,0.58\r
WY,Big Horn County,216500,1198,0.44\r
WY,Campbell County,279100,1599,0.51\r
WY,Carbon County,222700,1279,0.55\r
WY,Converse County,292700,1630,0.53\r
WY,Crook County,285800,1610,0.44\r
WY,Fremont County,268800,1671,0.53\r
WY,Goshen County,239600,1419,0.59\r
WY,Hot Springs County,227500,1236,0.62\r
WY,Johnson County,326800,1816,0.53\r
WY,Laramie County,348700,1980,0.56\r
WY,Lincoln County,372600,1664,0.48\r
WY,Natrona County,273000,1645,0.57\r
WY,Niobrara County,221500,1072,0.26\r
WY,Park County,400500,2262,0.60\r
WY,Platte County,297900,1549,0.45\r
WY,Sheridan County,394900,2177,0.56\r
WY,Sublette County,376200,1665,0.38\r
WY,Sweetwater County,251400,1542,0.63\r
WY,Teton County,1633900,7267,0.45\r
WY,Uinta County,290000,1565,0.47\r
WY,Washakie County,206000,1392,0.72\r
WY,Weston County,221700,1510,0.63\r
`,t=`Transaction Date,Post Date,Description,Category,Type,Amount,Memo
10/31/2026,11/01/2026,CAMPUS COFFEE CO,Food & Drink,Sale,-7.07,
10/31/2026,11/01/2026,ONLINE MARKETPLACE,Shopping,Sale,-18.32,
10/30/2026,10/31/2026,BUBBLE TEA BAR,Food & Drink,Sale,-12.61,
10/29/2026,10/30/2026,BUBBLE TEA BAR,Food & Drink,Sale,-10.02,
10/29/2026,10/30/2026,COUNTY MARKET #12,Groceries,Sale,-45.41,
10/28/2026,10/29/2026,GREEN STREET NOODLES,Food & Drink,Sale,-12.89,
10/25/2026,10/26/2026,LATE NIGHT TACOS,Food & Drink,Sale,-11.87,
10/24/2026,10/25/2026,GREEN STREET NOODLES,Food & Drink,Sale,-13.57,
10/24/2026,10/25/2026,CAMPUS GROCERY,Groceries,Sale,-32.51,
10/23/2026,10/24/2026,GREEN STREET NOODLES,Food & Drink,Sale,-10.58,
10/22/2026,10/23/2026,CAMPUS COFFEE CO,Food & Drink,Sale,-13.84,
10/21/2026,10/22/2026,CAMPUS COFFEE CO,Food & Drink,Sale,-13.07,
10/20/2026,10/21/2026,GREEN STREET NOODLES,Food & Drink,Sale,-15.94,
10/20/2026,10/21/2026,CAMPUS GROCERY,Groceries,Sale,-30.82,
10/19/2026,10/20/2026,CAMPUS COFFEE CO,Food & Drink,Sale,-13.20,
10/18/2026,10/19/2026,LATE NIGHT TACOS,Food & Drink,Sale,-12.58,
10/18/2026,10/19/2026,CAMPUS GROCERY,Groceries,Sale,-29.75,
10/18/2026,10/18/2026,Payment Thank You-Mobile,,Payment,586.40,
10/17/2026,10/18/2026,BUBBLE TEA BAR,Food & Drink,Sale,-9.02,
10/17/2026,10/18/2026,COUNTY MARKET #12,Groceries,Sale,-19.87,
10/16/2026,10/17/2026,LATE NIGHT TACOS,Food & Drink,Sale,-5.20,
10/15/2026,10/16/2026,BUBBLE TEA BAR,Food & Drink,Sale,-6.72,
10/14/2026,10/15/2026,GREEN STREET NOODLES,Food & Drink,Sale,-11.70,
10/13/2026,10/14/2026,GREEN STREET NOODLES,Food & Drink,Sale,-17.11,
10/12/2026,10/13/2026,GREEN STREET NOODLES,Food & Drink,Sale,-14.18,
10/11/2026,10/12/2026,LATE NIGHT TACOS,Food & Drink,Sale,-13.10,
10/11/2026,10/12/2026,BOOKSTORE ON GREEN,Shopping,Sale,-28.37,
10/08/2026,10/09/2026,GREEN STREET NOODLES,Food & Drink,Sale,-16.28,
10/07/2026,10/08/2026,LATE NIGHT TACOS,Food & Drink,Sale,-8.64,
10/07/2026,10/08/2026,CAMPUS GROCERY,Groceries,Sale,-29.85,
10/06/2026,10/07/2026,CAMPUS COFFEE CO,Food & Drink,Sale,-6.43,
10/05/2026,10/06/2026,GREEN STREET NOODLES,Food & Drink,Sale,-17.88,
10/04/2026,10/05/2026,LATE NIGHT TACOS,Food & Drink,Sale,-5.74,
10/04/2026,10/05/2026,CAMPUS GROCERY,Groceries,Sale,-29.42,
10/03/2026,10/04/2026,BUBBLE TEA BAR,Food & Drink,Sale,-14.41,
10/01/2026,10/02/2026,CAMPUS COFFEE CO,Food & Drink,Sale,-12.35,
09/30/2026,10/01/2026,LATE NIGHT TACOS,Food & Drink,Sale,-5.74,
09/29/2026,09/30/2026,LATE NIGHT TACOS,Food & Drink,Sale,-13.67,
09/28/2026,09/29/2026,BUBBLE TEA BAR,Food & Drink,Sale,-18.00,
09/27/2026,09/28/2026,GREEN STREET NOODLES,Food & Drink,Sale,-15.66,
09/27/2026,09/28/2026,COUNTY MARKET #12,Groceries,Sale,-40.63,
09/26/2026,09/27/2026,LATE NIGHT TACOS,Food & Drink,Sale,-10.03,
09/26/2026,09/27/2026,COUNTY MARKET #12,Groceries,Sale,-38.33,
09/26/2026,09/27/2026,CINEMA 8,Entertainment,Sale,-26.56,
09/24/2026,09/25/2026,CAMPUS COFFEE CO,Food & Drink,Sale,-17.61,
09/22/2026,09/23/2026,GREEN STREET NOODLES,Food & Drink,Sale,-12.58,
09/20/2026,09/21/2026,CAMPUS COFFEE CO,Food & Drink,Sale,-14.75,
09/19/2026,09/20/2026,CAMPUS GROCERY,Groceries,Sale,-18.45,
09/19/2026,09/20/2026,BOOKSTORE ON GREEN,Shopping,Sale,-38.06,
09/18/2026,09/19/2026,COUNTY MARKET #12,Groceries,Sale,-37.13,
09/18/2026,09/18/2026,Payment Thank You-Mobile,,Payment,561.53,
09/17/2026,09/18/2026,CAMPUS COFFEE CO,Food & Drink,Sale,-9.26,
09/16/2026,09/17/2026,GREEN STREET NOODLES,Food & Drink,Sale,-9.15,
09/16/2026,09/17/2026,CAMPUS GROCERY,Groceries,Sale,-47.03,
09/13/2026,09/14/2026,CAMPUS COFFEE CO,Food & Drink,Sale,-9.66,
09/12/2026,09/13/2026,LATE NIGHT TACOS,Food & Drink,Sale,-8.35,
09/11/2026,09/12/2026,CAMPUS COFFEE CO,Food & Drink,Sale,-12.00,
09/11/2026,09/12/2026,CAMPUS GROCERY,Groceries,Sale,-23.04,
09/10/2026,09/11/2026,CAMPUS COFFEE CO,Food & Drink,Sale,-11.13,
09/09/2026,09/10/2026,LATE NIGHT TACOS,Food & Drink,Sale,-16.32,
09/09/2026,09/10/2026,COUNTY MARKET #12,Groceries,Sale,-20.98,
09/08/2026,09/09/2026,BUBBLE TEA BAR,Food & Drink,Sale,-8.08,
09/08/2026,09/09/2026,GAME STORE,Entertainment,Sale,-17.18,
09/06/2026,09/07/2026,BUBBLE TEA BAR,Food & Drink,Sale,-12.44,
09/05/2026,09/06/2026,GREEN STREET NOODLES,Food & Drink,Sale,-13.05,
09/05/2026,09/06/2026,ONLINE MARKETPLACE,Shopping,Sale,-46.20,
09/04/2026,09/05/2026,LATE NIGHT TACOS,Food & Drink,Sale,-7.00,
09/02/2026,09/03/2026,GREEN STREET NOODLES,Food & Drink,Sale,-17.36,
09/01/2026,09/02/2026,LATE NIGHT TACOS,Food & Drink,Sale,-9.18,
09/01/2026,09/02/2026,COUNTY MARKET #12,Groceries,Sale,-54.56,
08/31/2026,09/01/2026,GREEN STREET NOODLES,Food & Drink,Sale,-7.80,
08/31/2026,09/01/2026,CAMPUS GROCERY,Groceries,Sale,-39.70,
08/30/2026,08/31/2026,BUBBLE TEA BAR,Food & Drink,Sale,-17.58,
08/29/2026,08/30/2026,CAMPUS GROCERY,Groceries,Sale,-18.62,
08/27/2026,08/28/2026,CAMPUS COFFEE CO,Food & Drink,Sale,-13.75,
08/26/2026,08/27/2026,CAMPUS COFFEE CO,Food & Drink,Sale,-12.45,
08/25/2026,08/26/2026,GREEN STREET NOODLES,Food & Drink,Sale,-14.80,
08/24/2026,08/25/2026,BUBBLE TEA BAR,Food & Drink,Sale,-15.21,
08/23/2026,08/24/2026,CAMPUS COFFEE CO,Food & Drink,Sale,-17.66,
08/22/2026,08/23/2026,GREEN STREET NOODLES,Food & Drink,Sale,-6.89,
08/21/2026,08/22/2026,BUBBLE TEA BAR,Food & Drink,Sale,-14.51,
08/20/2026,08/21/2026,BOOKSTORE ON GREEN,Shopping,Sale,-36.34,
08/19/2026,08/20/2026,LATE NIGHT TACOS,Food & Drink,Sale,-12.60,
08/19/2026,08/20/2026,COUNTY MARKET #12,Groceries,Sale,-25.63,
08/18/2026,08/19/2026,LATE NIGHT TACOS,Food & Drink,Sale,-15.54,
08/18/2026,08/18/2026,Payment Thank You-Mobile,,Payment,350.63,
08/16/2026,08/17/2026,LATE NIGHT TACOS,Food & Drink,Sale,-5.92,
08/14/2026,08/15/2026,CAMPUS COFFEE CO,Food & Drink,Sale,-15.34,
08/13/2026,08/14/2026,LATE NIGHT TACOS,Food & Drink,Sale,-9.97,
08/12/2026,08/13/2026,BUBBLE TEA BAR,Food & Drink,Sale,-17.40,
08/10/2026,08/11/2026,CAMPUS COFFEE CO,Food & Drink,Sale,-17.27,
08/09/2026,08/10/2026,GREEN STREET NOODLES,Food & Drink,Sale,-12.64,
08/05/2026,08/06/2026,LATE NIGHT TACOS,Food & Drink,Sale,-10.47,
08/04/2026,08/05/2026,CAMPUS COFFEE CO,Food & Drink,Sale,-10.65,
08/02/2026,08/03/2026,CAMPUS COFFEE CO,Food & Drink,Sale,-6.70,
08/01/2026,08/02/2026,CAMPUS COFFEE CO,Food & Drink,Sale,-14.81,
08/01/2026,08/02/2026,ONLINE MARKETPLACE,Shopping,Sale,-17.01,
07/31/2026,08/01/2026,GREEN STREET NOODLES,Food & Drink,Sale,-11.54,
07/29/2026,07/30/2026,BUBBLE TEA BAR,Food & Drink,Sale,-15.28,
07/28/2026,07/29/2026,LATE NIGHT TACOS,Food & Drink,Sale,-9.59,
07/28/2026,07/29/2026,CINEMA 8,Entertainment,Sale,-20.00,
07/27/2026,07/28/2026,COUNTY MARKET #12,Groceries,Sale,-54.64,
07/27/2026,07/28/2026,CINEMA 8,Entertainment,Sale,-26.77,
07/26/2026,07/27/2026,CAMPUS COFFEE CO,Food & Drink,Sale,-6.65,
07/25/2026,07/26/2026,CAMPUS COFFEE CO,Food & Drink,Sale,-5.59,
07/23/2026,07/24/2026,GREEN STREET NOODLES,Food & Drink,Sale,-10.64,
07/22/2026,07/23/2026,BUBBLE TEA BAR,Food & Drink,Sale,-15.31,
07/21/2026,07/22/2026,CAMPUS COFFEE CO,Food & Drink,Sale,-9.94,
07/20/2026,07/21/2026,GREEN STREET NOODLES,Food & Drink,Sale,-12.66,
07/18/2026,07/19/2026,LATE NIGHT TACOS,Food & Drink,Sale,-6.72,
07/18/2026,07/18/2026,Payment Thank You-Mobile,,Payment,570.94,
07/17/2026,07/18/2026,CAMPUS COFFEE CO,Food & Drink,Sale,-15.32,
07/16/2026,07/17/2026,CAMPUS COFFEE CO,Food & Drink,Sale,-5.51,
07/15/2026,07/16/2026,LATE NIGHT TACOS,Food & Drink,Sale,-7.55,
07/14/2026,07/15/2026,BUBBLE TEA BAR,Food & Drink,Sale,-10.35,
07/11/2026,07/12/2026,CAMPUS COFFEE CO,Food & Drink,Sale,-13.72,
07/11/2026,07/12/2026,COUNTY MARKET #12,Groceries,Sale,-51.52,
07/10/2026,07/11/2026,CAMPUS COFFEE CO,Food & Drink,Sale,-8.35,
07/10/2026,07/11/2026,CAMPUS GROCERY,Groceries,Sale,-44.85,
07/09/2026,07/10/2026,LATE NIGHT TACOS,Food & Drink,Sale,-17.47,
07/08/2026,07/09/2026,CAMPUS COFFEE CO,Food & Drink,Sale,-16.05,
07/07/2026,07/08/2026,LATE NIGHT TACOS,Food & Drink,Sale,-7.66,
07/06/2026,07/07/2026,GREEN STREET NOODLES,Food & Drink,Sale,-8.17,
07/05/2026,07/06/2026,LATE NIGHT TACOS,Food & Drink,Sale,-15.75,
07/04/2026,07/05/2026,CAMPUS COFFEE CO,Food & Drink,Sale,-10.48,
07/03/2026,07/04/2026,GREEN STREET NOODLES,Food & Drink,Sale,-10.07,
07/03/2026,07/04/2026,COUNTY MARKET #12,Groceries,Sale,-24.33,
07/02/2026,07/03/2026,CAMPUS GROCERY,Groceries,Sale,-31.49,
07/01/2026,07/02/2026,LATE NIGHT TACOS,Food & Drink,Sale,-6.01,
06/30/2026,07/01/2026,LATE NIGHT TACOS,Food & Drink,Sale,-6.08,
06/29/2026,06/30/2026,CAMPUS COFFEE CO,Food & Drink,Sale,-7.43,
06/28/2026,06/29/2026,CAMPUS COFFEE CO,Food & Drink,Sale,-17.91,
06/28/2026,06/29/2026,COUNTY MARKET #12,Groceries,Sale,-47.11,
06/27/2026,06/28/2026,GREEN STREET NOODLES,Food & Drink,Sale,-15.02,
06/27/2026,06/28/2026,CAMPUS GROCERY,Groceries,Sale,-27.56,
06/26/2026,06/27/2026,BUBBLE TEA BAR,Food & Drink,Sale,-13.67,
06/25/2026,06/26/2026,CAMPUS COFFEE CO,Food & Drink,Sale,-16.41,
06/24/2026,06/25/2026,BUBBLE TEA BAR,Food & Drink,Sale,-17.27,
06/23/2026,06/24/2026,LATE NIGHT TACOS,Food & Drink,Sale,-8.69,
06/23/2026,06/24/2026,CAMPUS GROCERY,Groceries,Sale,-35.84,
06/22/2026,06/23/2026,GREEN STREET NOODLES,Food & Drink,Sale,-9.98,
06/21/2026,06/22/2026,CAMPUS COFFEE CO,Food & Drink,Sale,-10.51,
06/20/2026,06/21/2026,GREEN STREET NOODLES,Food & Drink,Sale,-9.77,
06/19/2026,06/20/2026,GREEN STREET NOODLES,Food & Drink,Sale,-11.49,
06/19/2026,06/20/2026,CAMPUS GROCERY,Groceries,Sale,-25.85,
06/18/2026,06/18/2026,Payment Thank You-Mobile,,Payment,371.89,
06/17/2026,06/18/2026,LATE NIGHT TACOS,Food & Drink,Sale,-11.67,
06/15/2026,06/16/2026,GREEN STREET NOODLES,Food & Drink,Sale,-6.68,
06/14/2026,06/15/2026,GREEN STREET NOODLES,Food & Drink,Sale,-6.08,
06/13/2026,06/14/2026,LATE NIGHT TACOS,Food & Drink,Sale,-7.57,
06/12/2026,06/13/2026,CAMPUS COFFEE CO,Food & Drink,Sale,-10.99,
06/11/2026,06/12/2026,GREEN STREET NOODLES,Food & Drink,Sale,-9.13,
06/10/2026,06/11/2026,CAMPUS COFFEE CO,Food & Drink,Sale,-13.69,
06/08/2026,06/09/2026,CAMPUS COFFEE CO,Food & Drink,Sale,-10.30,
06/06/2026,06/07/2026,CAMPUS COFFEE CO,Food & Drink,Sale,-11.20,
06/05/2026,06/06/2026,BUBBLE TEA BAR,Food & Drink,Sale,-5.57,
06/04/2026,06/05/2026,CAMPUS COFFEE CO,Food & Drink,Sale,-8.33,
06/01/2026,06/02/2026,GREEN STREET NOODLES,Food & Drink,Sale,-16.52,
06/01/2026,06/02/2026,CAMPUS GROCERY,Groceries,Sale,-21.44,
05/31/2026,06/01/2026,BUS TICKETS ONLINE,Travel,Sale,-30.04,
05/30/2026,05/31/2026,CAMPUS COFFEE CO,Food & Drink,Sale,-6.47,
05/28/2026,05/29/2026,LATE NIGHT TACOS,Food & Drink,Sale,-6.58,
05/27/2026,05/28/2026,LATE NIGHT TACOS,Food & Drink,Sale,-13.21,
05/25/2026,05/26/2026,LATE NIGHT TACOS,Food & Drink,Sale,-8.54,
05/24/2026,05/25/2026,GREEN STREET NOODLES,Food & Drink,Sale,-15.61,
05/24/2026,05/25/2026,COUNTY MARKET #12,Groceries,Sale,-24.47,
05/23/2026,05/24/2026,LATE NIGHT TACOS,Food & Drink,Sale,-14.84,
05/22/2026,05/23/2026,CAMPUS COFFEE CO,Food & Drink,Sale,-9.42,
05/21/2026,05/22/2026,LATE NIGHT TACOS,Food & Drink,Sale,-8.97,
05/20/2026,05/21/2026,BUBBLE TEA BAR,Food & Drink,Sale,-7.75,
05/19/2026,05/20/2026,BUBBLE TEA BAR,Food & Drink,Sale,-14.04,
05/19/2026,05/20/2026,ONLINE MARKETPLACE,Shopping,Sale,-13.33,
05/18/2026,05/19/2026,LATE NIGHT TACOS,Food & Drink,Sale,-13.48,
05/18/2026,05/19/2026,COUNTY MARKET #12,Groceries,Sale,-41.25,
05/18/2026,05/18/2026,Payment Thank You-Mobile,,Payment,632.17,
05/17/2026,05/18/2026,BUBBLE TEA BAR,Food & Drink,Sale,-14.45,
05/16/2026,05/17/2026,CAMPUS COFFEE CO,Food & Drink,Sale,-14.70,
05/13/2026,05/14/2026,BUBBLE TEA BAR,Food & Drink,Sale,-6.52,
05/13/2026,05/14/2026,CINEMA 8,Entertainment,Sale,-18.42,
05/12/2026,05/13/2026,BUBBLE TEA BAR,Food & Drink,Sale,-10.85,
05/12/2026,05/13/2026,CAMPUS GROCERY,Groceries,Sale,-31.93,
05/11/2026,05/12/2026,GREEN STREET NOODLES,Food & Drink,Sale,-13.99,
05/10/2026,05/11/2026,GREEN STREET NOODLES,Food & Drink,Sale,-16.44,
05/10/2026,05/11/2026,GAME STORE,Entertainment,Sale,-10.50,
05/09/2026,05/10/2026,CAMPUS COFFEE CO,Food & Drink,Sale,-17.13,
05/08/2026,05/09/2026,LATE NIGHT TACOS,Food & Drink,Sale,-7.89,
05/07/2026,05/08/2026,GREEN STREET NOODLES,Food & Drink,Sale,-6.46,
05/05/2026,05/06/2026,BOOKSTORE ON GREEN,Shopping,Sale,-40.37,
05/04/2026,05/05/2026,LATE NIGHT TACOS,Food & Drink,Sale,-17.36,
05/04/2026,05/05/2026,ONLINE MARKETPLACE,Shopping,Sale,-40.66,
05/03/2026,05/04/2026,CAMPUS COFFEE CO,Food & Drink,Sale,-12.62,
05/02/2026,05/03/2026,CAMPUS COFFEE CO,Food & Drink,Sale,-13.23,
05/01/2026,05/02/2026,BUBBLE TEA BAR,Food & Drink,Sale,-8.18,
05/01/2026,05/02/2026,ONLINE MARKETPLACE,Shopping,Sale,-58.56,
05/01/2026,05/02/2026,BUS TICKETS ONLINE,Travel,Sale,-42.75,
04/30/2026,05/01/2026,BUBBLE TEA BAR,Food & Drink,Sale,-16.17,
04/29/2026,04/30/2026,BUBBLE TEA BAR,Food & Drink,Sale,-10.50,
04/28/2026,04/29/2026,BUBBLE TEA BAR,Food & Drink,Sale,-6.09,
04/27/2026,04/28/2026,GREEN STREET NOODLES,Food & Drink,Sale,-16.51,
04/27/2026,04/28/2026,COUNTY MARKET #12,Groceries,Sale,-31.79,
04/26/2026,04/27/2026,GREEN STREET NOODLES,Food & Drink,Sale,-6.38,
04/25/2026,04/26/2026,GREEN STREET NOODLES,Food & Drink,Sale,-9.44,
04/24/2026,04/25/2026,GREEN STREET NOODLES,Food & Drink,Sale,-15.80,
04/21/2026,04/22/2026,LATE NIGHT TACOS,Food & Drink,Sale,-14.38,
04/20/2026,04/21/2026,BUBBLE TEA BAR,Food & Drink,Sale,-5.58,
04/19/2026,04/20/2026,CAMPUS COFFEE CO,Food & Drink,Sale,-13.53,
04/17/2026,04/18/2026,CAMPUS GROCERY,Groceries,Sale,-48.43,
04/16/2026,04/17/2026,GAME STORE,Entertainment,Sale,-13.22,
04/15/2026,04/16/2026,CAMPUS GROCERY,Groceries,Sale,-33.51,
04/14/2026,04/15/2026,BUBBLE TEA BAR,Food & Drink,Sale,-16.98,
04/13/2026,04/14/2026,CAMPUS COFFEE CO,Food & Drink,Sale,-12.40,
04/12/2026,04/13/2026,GREEN STREET NOODLES,Food & Drink,Sale,-10.52,
04/10/2026,04/11/2026,BUBBLE TEA BAR,Food & Drink,Sale,-14.85,
04/09/2026,04/10/2026,CAMPUS COFFEE CO,Food & Drink,Sale,-11.11,
04/09/2026,04/10/2026,GAME STORE,Entertainment,Sale,-19.31,
04/08/2026,04/09/2026,CAMPUS COFFEE CO,Food & Drink,Sale,-15.34,
04/08/2026,04/09/2026,COUNTY MARKET #12,Groceries,Sale,-43.65,
04/07/2026,04/08/2026,BUBBLE TEA BAR,Food & Drink,Sale,-13.30,
04/06/2026,04/07/2026,BUBBLE TEA BAR,Food & Drink,Sale,-15.29,
04/05/2026,04/06/2026,BUBBLE TEA BAR,Food & Drink,Sale,-12.39,
04/04/2026,04/05/2026,BUBBLE TEA BAR,Food & Drink,Sale,-7.21,
04/03/2026,04/04/2026,CAMPUS COFFEE CO,Food & Drink,Sale,-7.98,
04/03/2026,04/04/2026,CAMPUS GROCERY,Groceries,Sale,-25.72,
04/02/2026,04/03/2026,COUNTY MARKET #12,Groceries,Sale,-32.71,
`,r=`Details,Posting Date,Description,Amount,Type,Balance,Check or Slip #
CREDIT,10/30/2026,"CAMPUS DINING PAYROLL     PPD ID: 0000000000",408.84,ACH_CREDIT,8700.00,,
CREDIT,10/28/2026,"INTEREST PAYMENT",3.30,MISC_CREDIT,8291.16,,
CREDIT,10/16/2026,"CAMPUS DINING PAYROLL     PPD ID: 0000000000",432.09,ACH_CREDIT,8287.86,,
CREDIT,10/12/2026,"ZELLE FROM FAMILY",150.00,QUICKPAY_CREDIT,7855.77,,
CREDIT,10/04/2026,"VENMO CASHOUT TUTORING",60.00,ACH_CREDIT,7705.77,,
CREDIT,10/02/2026,"CAMPUS DINING PAYROLL     PPD ID: 0000000000",433.22,ACH_CREDIT,7645.77,,
DEBIT,10/01/2026,"CITY UTILITIES",-60.00,ACH_DEBIT,7212.55,,
CREDIT,09/28/2026,"INTEREST PAYMENT",1.76,MISC_CREDIT,7272.55,,
CREDIT,09/18/2026,"CAMPUS DINING PAYROLL     PPD ID: 0000000000",393.27,ACH_CREDIT,7270.79,,
CREDIT,09/13/2026,"VENMO CASHOUT TUTORING",60.00,ACH_CREDIT,6877.52,,
CREDIT,09/04/2026,"CAMPUS DINING PAYROLL     PPD ID: 0000000000",489.75,ACH_CREDIT,6817.52,,
DEBIT,09/01/2026,"CITY UTILITIES",-60.00,ACH_DEBIT,6327.77,,
CREDIT,08/28/2026,"INTEREST PAYMENT",3.31,MISC_CREDIT,6387.77,,
CREDIT,08/21/2026,"CAMPUS DINING PAYROLL     PPD ID: 0000000000",443.35,ACH_CREDIT,6384.46,,
CREDIT,08/16/2026,"VENMO CASHOUT TUTORING",90.00,ACH_CREDIT,5941.11,,
CREDIT,08/12/2026,"ZELLE FROM FAMILY",150.00,QUICKPAY_CREDIT,5851.11,,
CREDIT,08/09/2026,"VENMO CASHOUT TUTORING",60.00,ACH_CREDIT,5701.11,,
CREDIT,08/07/2026,"CAMPUS DINING PAYROLL     PPD ID: 0000000000",388.67,ACH_CREDIT,5641.11,,
CREDIT,08/02/2026,"VENMO CASHOUT TUTORING",90.00,ACH_CREDIT,5252.44,,
DEBIT,08/01/2026,"CITY UTILITIES",-60.00,ACH_DEBIT,5162.44,,
CREDIT,07/28/2026,"INTEREST PAYMENT",2.32,MISC_CREDIT,5222.44,,
CREDIT,07/24/2026,"CAMPUS DINING PAYROLL     PPD ID: 0000000000",484.44,ACH_CREDIT,5220.12,,
CREDIT,07/10/2026,"CAMPUS DINING PAYROLL     PPD ID: 0000000000",424.91,ACH_CREDIT,4735.68,,
DEBIT,07/01/2026,"CITY UTILITIES",-60.00,ACH_DEBIT,4310.77,,
CREDIT,06/28/2026,"INTEREST PAYMENT",3.85,MISC_CREDIT,4370.77,,
CREDIT,06/26/2026,"CAMPUS DINING PAYROLL     PPD ID: 0000000000",499.67,ACH_CREDIT,4366.92,,
CREDIT,06/12/2026,"CAMPUS DINING PAYROLL     PPD ID: 0000000000",518.45,ACH_CREDIT,3717.25,,
CREDIT,06/12/2026,"ZELLE FROM FAMILY",150.00,QUICKPAY_CREDIT,3867.25,,
DEBIT,06/01/2026,"CITY UTILITIES",-60.00,ACH_DEBIT,3198.80,,
CREDIT,05/29/2026,"CAMPUS DINING PAYROLL     PPD ID: 0000000000",402.13,ACH_CREDIT,3258.80,,
CREDIT,05/28/2026,"INTEREST PAYMENT",4.40,MISC_CREDIT,2856.67,,
CREDIT,05/24/2026,"VENMO CASHOUT TUTORING",30.00,ACH_CREDIT,2852.27,,
CREDIT,05/15/2026,"CAMPUS DINING PAYROLL     PPD ID: 0000000000",476.00,ACH_CREDIT,2822.27,,
CREDIT,05/10/2026,"VENMO CASHOUT TUTORING",90.00,ACH_CREDIT,2346.27,,
CREDIT,05/01/2026,"CAMPUS DINING PAYROLL     PPD ID: 0000000000",422.80,ACH_CREDIT,2316.27,,
DEBIT,05/01/2026,"CITY UTILITIES",-60.00,ACH_DEBIT,2256.27,,
CREDIT,04/28/2026,"INTEREST PAYMENT",2.05,MISC_CREDIT,1893.47,,
CREDIT,04/17/2026,"CAMPUS DINING PAYROLL     PPD ID: 0000000000",416.71,ACH_CREDIT,1891.42,,
CREDIT,04/12/2026,"ZELLE FROM FAMILY",150.00,QUICKPAY_CREDIT,1474.71,,
CREDIT,04/05/2026,"VENMO CASHOUT TUTORING",45.00,ACH_CREDIT,1324.71,,
CREDIT,04/03/2026,"CAMPUS DINING PAYROLL     PPD ID: 0000000000",439.71,ACH_CREDIT,1279.71,,
DEBIT,04/01/2026,"CITY UTILITIES",-60.00,ACH_DEBIT,840.00,,
`,a=`Transaction Date,Post Date,Description,Category,Type,Amount,Memo
10/26/2026,10/27/2026,PIZZA PLACE,Food & Drink,Sale,-16.69,
10/26/2026,10/26/2026,Payment Thank You-Mobile,,Payment,1139.30,
10/25/2026,10/26/2026,COFFEE ROASTERS,Food & Drink,Sale,-16.44,
10/23/2026,10/24/2026,HOME GOODS,Shopping,Sale,-64.44,
10/20/2026,10/21/2026,DESK LUNCH CAFE,Food & Drink,Sale,-8.60,
10/19/2026,10/20/2026,HIGHWAY GAS,Gas,Sale,-45.73,
10/19/2026,10/20/2026,DESK LUNCH CAFE,Food & Drink,Sale,-18.04,
10/18/2026,10/19/2026,WAREHOUSE CLUB,Groceries,Sale,-33.78,
10/16/2026,10/17/2026,COFFEE ROASTERS,Food & Drink,Sale,-19.58,
10/15/2026,10/16/2026,FRESH MARKET,Groceries,Sale,-50.20,
10/15/2026,10/16/2026,HOME GOODS,Shopping,Sale,-54.23,
10/14/2026,10/15/2026,OUTDOOR SUPPLY,Shopping,Sale,-29.50,
10/13/2026,10/14/2026,CORNER FUEL,Gas,Sale,-47.25,
10/12/2026,10/13/2026,OUTDOOR SUPPLY,Shopping,Sale,-71.49,
10/11/2026,10/12/2026,DESK LUNCH CAFE,Food & Drink,Sale,-13.88,
10/10/2026,10/11/2026,COFFEE ROASTERS,Food & Drink,Sale,-18.11,
10/10/2026,10/11/2026,BOWLING LANES,Entertainment,Sale,-57.97,
10/09/2026,10/10/2026,COFFEE ROASTERS,Food & Drink,Sale,-16.34,
10/08/2026,10/09/2026,PIZZA PLACE,Food & Drink,Sale,-11.45,
10/07/2026,10/08/2026,FRESH MARKET,Groceries,Sale,-55.88,
10/06/2026,10/07/2026,COFFEE ROASTERS,Food & Drink,Sale,-17.47,
10/05/2026,10/06/2026,WAREHOUSE CLUB,Groceries,Sale,-45.73,
10/05/2026,10/06/2026,DESK LUNCH CAFE,Food & Drink,Sale,-18.05,
10/04/2026,10/05/2026,WAREHOUSE CLUB,Groceries,Sale,-40.76,
10/02/2026,10/03/2026,FRESH MARKET,Groceries,Sale,-63.37,
09/30/2026,10/01/2026,WAREHOUSE CLUB,Groceries,Sale,-40.78,
09/29/2026,09/30/2026,FRESH MARKET,Groceries,Sale,-53.73,
09/29/2026,09/30/2026,CORNER FUEL,Gas,Sale,-40.19,
09/28/2026,09/29/2026,WAREHOUSE CLUB,Groceries,Sale,-76.52,
09/27/2026,09/28/2026,OUTDOOR SUPPLY,Shopping,Sale,-82.75,
09/26/2026,09/27/2026,BOWLING LANES,Entertainment,Sale,-25.51,
09/26/2026,09/26/2026,Payment Thank You-Mobile,,Payment,730.09,
09/25/2026,09/26/2026,HIGHWAY GAS,Gas,Sale,-43.54,
09/22/2026,09/23/2026,HOME GOODS,Shopping,Sale,-38.87,
09/20/2026,09/21/2026,PIZZA PLACE,Food & Drink,Sale,-8.80,
09/19/2026,09/20/2026,COFFEE ROASTERS,Food & Drink,Sale,-19.43,
09/18/2026,09/19/2026,FRESH MARKET,Groceries,Sale,-37.24,
09/17/2026,09/18/2026,DESK LUNCH CAFE,Food & Drink,Sale,-19.58,
09/16/2026,09/17/2026,WAREHOUSE CLUB,Groceries,Sale,-47.29,
09/15/2026,09/16/2026,OUTDOOR SUPPLY,Shopping,Sale,-49.74,
09/14/2026,09/15/2026,WAREHOUSE CLUB,Groceries,Sale,-58.23,
09/13/2026,09/14/2026,FRESH MARKET,Groceries,Sale,-43.16,
09/13/2026,09/14/2026,COFFEE ROASTERS,Food & Drink,Sale,-18.32,
09/11/2026,09/12/2026,OUTDOOR SUPPLY,Shopping,Sale,-28.48,
09/09/2026,09/10/2026,HIGHWAY GAS,Gas,Sale,-36.00,
09/09/2026,09/10/2026,PIZZA PLACE,Food & Drink,Sale,-19.82,
09/08/2026,09/09/2026,WAREHOUSE CLUB,Groceries,Sale,-80.95,
09/08/2026,09/09/2026,DESK LUNCH CAFE,Food & Drink,Sale,-9.52,
09/06/2026,09/07/2026,DESK LUNCH CAFE,Food & Drink,Sale,-16.15,
09/05/2026,09/06/2026,HOME GOODS,Shopping,Sale,-31.14,
09/02/2026,09/03/2026,CONCERT TICKETS,Entertainment,Sale,-20.91,
09/01/2026,09/02/2026,WAREHOUSE CLUB,Groceries,Sale,-48.48,
09/01/2026,09/02/2026,DESK LUNCH CAFE,Food & Drink,Sale,-16.72,
08/31/2026,09/01/2026,PIZZA PLACE,Food & Drink,Sale,-14.78,
08/29/2026,08/30/2026,FRESH MARKET,Groceries,Sale,-47.60,
08/29/2026,08/30/2026,DESK LUNCH CAFE,Food & Drink,Sale,-18.61,
08/26/2026,08/27/2026,COFFEE ROASTERS,Food & Drink,Sale,-19.10,
08/26/2026,08/26/2026,Payment Thank You-Mobile,,Payment,1360.18,
08/25/2026,08/26/2026,DESK LUNCH CAFE,Food & Drink,Sale,-20.04,
08/22/2026,08/23/2026,FRESH MARKET,Groceries,Sale,-63.38,
08/22/2026,08/23/2026,CORNER FUEL,Gas,Sale,-34.40,
08/22/2026,08/23/2026,COFFEE ROASTERS,Food & Drink,Sale,-23.73,
08/21/2026,08/22/2026,HIGHWAY GAS,Gas,Sale,-42.42,
08/20/2026,08/21/2026,WAREHOUSE CLUB,Groceries,Sale,-72.57,
08/18/2026,08/19/2026,HOME GOODS,Shopping,Sale,-71.81,
08/17/2026,08/18/2026,HIGHWAY GAS,Gas,Sale,-49.55,
08/16/2026,08/17/2026,FRESH MARKET,Groceries,Sale,-51.17,
08/13/2026,08/14/2026,PIZZA PLACE,Food & Drink,Sale,-13.31,
08/12/2026,08/13/2026,ONLINE MARKETPLACE,Shopping,Sale,-57.04,
08/10/2026,08/11/2026,FRESH MARKET,Groceries,Sale,-75.43,
08/10/2026,08/11/2026,PIZZA PLACE,Food & Drink,Sale,-21.89,
08/08/2026,08/09/2026,WAREHOUSE CLUB,Groceries,Sale,-65.18,
08/06/2026,08/07/2026,PIZZA PLACE,Food & Drink,Sale,-15.19,
08/06/2026,08/07/2026,OUTDOOR SUPPLY,Shopping,Sale,-65.30,
08/04/2026,08/05/2026,BOWLING LANES,Entertainment,Sale,-39.47,
08/03/2026,08/04/2026,WAREHOUSE CLUB,Groceries,Sale,-56.04,
08/02/2026,08/03/2026,CORNER FUEL,Gas,Sale,-32.17,
08/02/2026,08/03/2026,COFFEE ROASTERS,Food & Drink,Sale,-18.73,
08/02/2026,08/03/2026,ROADSIDE INN,Travel,Sale,-260.44,
08/01/2026,08/02/2026,FRESH MARKET,Groceries,Sale,-42.50,
07/31/2026,08/01/2026,WAREHOUSE CLUB,Groceries,Sale,-43.21,
07/30/2026,07/31/2026,FRESH MARKET,Groceries,Sale,-45.43,
07/30/2026,07/31/2026,DESK LUNCH CAFE,Food & Drink,Sale,-13.51,
07/29/2026,07/30/2026,WAREHOUSE CLUB,Groceries,Sale,-63.89,
07/29/2026,07/30/2026,PIZZA PLACE,Food & Drink,Sale,-16.20,
07/28/2026,07/29/2026,WAREHOUSE CLUB,Groceries,Sale,-71.93,
07/28/2026,07/29/2026,COFFEE ROASTERS,Food & Drink,Sale,-8.78,
07/26/2026,07/27/2026,DESK LUNCH CAFE,Food & Drink,Sale,-14.52,
07/26/2026,07/26/2026,Payment Thank You-Mobile,,Payment,812.51,
07/24/2026,07/25/2026,BOWLING LANES,Entertainment,Sale,-32.50,
07/22/2026,07/23/2026,COFFEE ROASTERS,Food & Drink,Sale,-9.25,
07/21/2026,07/22/2026,CORNER FUEL,Gas,Sale,-46.80,
07/21/2026,07/22/2026,DESK LUNCH CAFE,Food & Drink,Sale,-19.13,
07/19/2026,07/20/2026,WAREHOUSE CLUB,Groceries,Sale,-80.33,
07/18/2026,07/19/2026,PIZZA PLACE,Food & Drink,Sale,-13.65,
07/15/2026,07/16/2026,FRESH MARKET,Groceries,Sale,-64.57,
07/15/2026,07/16/2026,DESK LUNCH CAFE,Food & Drink,Sale,-20.84,
07/14/2026,07/15/2026,HIGHWAY GAS,Gas,Sale,-47.13,
07/14/2026,07/15/2026,DESK LUNCH CAFE,Food & Drink,Sale,-13.97,
07/13/2026,07/14/2026,FRESH MARKET,Groceries,Sale,-58.76,
07/11/2026,07/12/2026,CORNER FUEL,Gas,Sale,-36.46,
07/09/2026,07/10/2026,DESK LUNCH CAFE,Food & Drink,Sale,-15.48,
07/08/2026,07/09/2026,OUTDOOR SUPPLY,Shopping,Sale,-55.26,
07/05/2026,07/06/2026,OUTDOOR SUPPLY,Shopping,Sale,-42.91,
07/04/2026,07/05/2026,CORNER FUEL,Gas,Sale,-45.63,
07/03/2026,07/04/2026,HIGHWAY GAS,Gas,Sale,-46.01,
07/02/2026,07/03/2026,PIZZA PLACE,Food & Drink,Sale,-12.91,
07/01/2026,07/02/2026,DESK LUNCH CAFE,Food & Drink,Sale,-8.13,
06/30/2026,07/01/2026,HIGHWAY GAS,Gas,Sale,-36.14,
06/29/2026,06/30/2026,CORNER FUEL,Gas,Sale,-34.11,
06/29/2026,06/30/2026,DESK LUNCH CAFE,Food & Drink,Sale,-13.93,
06/28/2026,06/29/2026,COFFEE ROASTERS,Food & Drink,Sale,-16.05,
06/26/2026,06/26/2026,Payment Thank You-Mobile,,Payment,1149.04,
06/25/2026,06/26/2026,CONCERT TICKETS,Entertainment,Sale,-68.32,
06/22/2026,06/23/2026,DESK LUNCH CAFE,Food & Drink,Sale,-15.99,
06/21/2026,06/22/2026,WAREHOUSE CLUB,Groceries,Sale,-82.85,
06/20/2026,06/21/2026,CORNER FUEL,Gas,Sale,-48.04,
06/18/2026,06/19/2026,PIZZA PLACE,Food & Drink,Sale,-16.26,
06/18/2026,06/19/2026,CONCERT TICKETS,Entertainment,Sale,-34.36,
06/17/2026,06/18/2026,OUTDOOR SUPPLY,Shopping,Sale,-70.98,
06/15/2026,06/16/2026,FRESH MARKET,Groceries,Sale,-82.18,
06/15/2026,06/16/2026,PIZZA PLACE,Food & Drink,Sale,-9.03,
06/14/2026,06/15/2026,DESK LUNCH CAFE,Food & Drink,Sale,-19.37,
06/14/2026,06/15/2026,ONLINE MARKETPLACE,Shopping,Sale,-56.12,
06/11/2026,06/12/2026,FRESH MARKET,Groceries,Sale,-71.05,
06/10/2026,06/11/2026,FRESH MARKET,Groceries,Sale,-62.83,
06/09/2026,06/10/2026,WAREHOUSE CLUB,Groceries,Sale,-84.59,
06/09/2026,06/10/2026,DESK LUNCH CAFE,Food & Drink,Sale,-8.50,
06/06/2026,06/07/2026,DESK LUNCH CAFE,Food & Drink,Sale,-11.22,
06/06/2026,06/07/2026,REGIONAL AIRLINE,Travel,Sale,-177.69,
06/05/2026,06/06/2026,COFFEE ROASTERS,Food & Drink,Sale,-15.51,
06/04/2026,06/05/2026,PIZZA PLACE,Food & Drink,Sale,-22.08,
06/03/2026,06/04/2026,FRESH MARKET,Groceries,Sale,-74.46,
06/03/2026,06/04/2026,COFFEE ROASTERS,Food & Drink,Sale,-16.66,
06/02/2026,06/03/2026,COFFEE ROASTERS,Food & Drink,Sale,-22.05,
06/01/2026,06/02/2026,COFFEE ROASTERS,Food & Drink,Sale,-13.34,
05/29/2026,05/30/2026,WAREHOUSE CLUB,Groceries,Sale,-37.22,
05/28/2026,05/29/2026,WAREHOUSE CLUB,Groceries,Sale,-82.48,
05/27/2026,05/28/2026,COFFEE ROASTERS,Food & Drink,Sale,-22.13,
05/26/2026,05/26/2026,Payment Thank You-Mobile,,Payment,998.36,
05/23/2026,05/24/2026,COFFEE ROASTERS,Food & Drink,Sale,-8.04,
05/21/2026,05/22/2026,COFFEE ROASTERS,Food & Drink,Sale,-20.76,
05/19/2026,05/20/2026,COFFEE ROASTERS,Food & Drink,Sale,-11.48,
05/18/2026,05/19/2026,DESK LUNCH CAFE,Food & Drink,Sale,-12.43,
05/18/2026,05/19/2026,ONLINE MARKETPLACE,Shopping,Sale,-21.67,
05/17/2026,05/18/2026,FRESH MARKET,Groceries,Sale,-30.68,
05/16/2026,05/17/2026,WAREHOUSE CLUB,Groceries,Sale,-65.92,
05/16/2026,05/17/2026,COFFEE ROASTERS,Food & Drink,Sale,-23.38,
05/13/2026,05/14/2026,WAREHOUSE CLUB,Groceries,Sale,-59.74,
05/09/2026,05/10/2026,WAREHOUSE CLUB,Groceries,Sale,-61.18,
05/09/2026,05/10/2026,PIZZA PLACE,Food & Drink,Sale,-8.85,
05/08/2026,05/09/2026,FRESH MARKET,Groceries,Sale,-62.63,
05/07/2026,05/08/2026,DESK LUNCH CAFE,Food & Drink,Sale,-9.47,
05/06/2026,05/07/2026,OUTDOOR SUPPLY,Shopping,Sale,-99.50,
05/05/2026,05/06/2026,FRESH MARKET,Groceries,Sale,-54.43,
05/03/2026,05/04/2026,WAREHOUSE CLUB,Groceries,Sale,-30.84,
05/03/2026,05/04/2026,CORNER FUEL,Gas,Sale,-48.40,
04/30/2026,05/01/2026,FRESH MARKET,Groceries,Sale,-69.02,
04/29/2026,04/30/2026,COFFEE ROASTERS,Food & Drink,Sale,-8.32,
04/27/2026,04/28/2026,FRESH MARKET,Groceries,Sale,-67.80,
04/27/2026,04/28/2026,CORNER FUEL,Gas,Sale,-44.88,
04/27/2026,04/28/2026,COFFEE ROASTERS,Food & Drink,Sale,-9.45,
04/26/2026,04/26/2026,Payment Thank You-Mobile,,Payment,617.97,
04/25/2026,04/26/2026,PIZZA PLACE,Food & Drink,Sale,-23.15,
04/25/2026,04/26/2026,CONCERT TICKETS,Entertainment,Sale,-60.03,
04/24/2026,04/25/2026,CONCERT TICKETS,Entertainment,Sale,-31.04,
04/23/2026,04/24/2026,COFFEE ROASTERS,Food & Drink,Sale,-9.20,
04/22/2026,04/23/2026,FRESH MARKET,Groceries,Sale,-44.48,
04/22/2026,04/23/2026,PIZZA PLACE,Food & Drink,Sale,-9.63,
04/21/2026,04/22/2026,DESK LUNCH CAFE,Food & Drink,Sale,-16.11,
04/20/2026,04/21/2026,BOWLING LANES,Entertainment,Sale,-45.67,
04/19/2026,04/20/2026,FRESH MARKET,Groceries,Sale,-32.47,
04/19/2026,04/20/2026,PIZZA PLACE,Food & Drink,Sale,-17.87,
04/18/2026,04/19/2026,FRESH MARKET,Groceries,Sale,-35.42,
04/17/2026,04/18/2026,ONLINE MARKETPLACE,Shopping,Sale,-75.28,
04/15/2026,04/16/2026,WAREHOUSE CLUB,Groceries,Sale,-42.48,
04/14/2026,04/15/2026,OUTDOOR SUPPLY,Shopping,Sale,-58.34,
04/12/2026,04/13/2026,COFFEE ROASTERS,Food & Drink,Sale,-16.57,
04/10/2026,04/11/2026,CORNER FUEL,Gas,Sale,-41.89,
04/09/2026,04/10/2026,WAREHOUSE CLUB,Groceries,Sale,-44.37,
04/04/2026,04/05/2026,HOME GOODS,Shopping,Sale,-82.78,
04/03/2026,04/04/2026,WAREHOUSE CLUB,Groceries,Sale,-46.15,
04/03/2026,04/04/2026,PIZZA PLACE,Food & Drink,Sale,-22.94,
04/03/2026,04/04/2026,BOWLING LANES,Entertainment,Sale,-21.39,
04/02/2026,04/03/2026,COFFEE ROASTERS,Food & Drink,Sale,-18.24,
`,C=`Details,Posting Date,Description,Amount,Type,Balance,Check or Slip #
CREDIT,10/31/2026,"NORTHWIND LABS PAYROLL    PPD ID: 0000000000",1412.53,ACH_CREDIT,13284.79,,
CREDIT,10/28/2026,"INTEREST PAYMENT",3.64,MISC_CREDIT,11872.26,,
CREDIT,10/15/2026,"NORTHWIND LABS PAYROLL    PPD ID: 0000000000",1399.87,ACH_CREDIT,11868.62,,
DEBIT,10/01/2026,"PARKSIDE APARTMENTS RENT",-1100.00,ACH_DEBIT,10468.75,,
CREDIT,09/30/2026,"NORTHWIND LABS PAYROLL    PPD ID: 0000000000",1394.72,ACH_CREDIT,11568.75,,
CREDIT,09/28/2026,"INTEREST PAYMENT",3.30,MISC_CREDIT,10174.03,,
CREDIT,09/15/2026,"NORTHWIND LABS PAYROLL    PPD ID: 0000000000",1395.78,ACH_CREDIT,10170.73,,
DEBIT,09/01/2026,"PARKSIDE APARTMENTS RENT",-1100.00,ACH_DEBIT,8774.95,,
CREDIT,08/31/2026,"NORTHWIND LABS PAYROLL    PPD ID: 0000000000",1407.56,ACH_CREDIT,9874.95,,
CREDIT,08/28/2026,"INTEREST PAYMENT",2.46,MISC_CREDIT,8467.39,,
CREDIT,08/15/2026,"NORTHWIND LABS PAYROLL    PPD ID: 0000000000",1422.04,ACH_CREDIT,8464.93,,
DEBIT,08/01/2026,"PARKSIDE APARTMENTS RENT",-1100.00,ACH_DEBIT,7042.89,,
CREDIT,07/31/2026,"NORTHWIND LABS PAYROLL    PPD ID: 0000000000",1424.22,ACH_CREDIT,8142.89,,
CREDIT,07/28/2026,"INTEREST PAYMENT",4.32,MISC_CREDIT,6718.67,,
CREDIT,07/15/2026,"NORTHWIND LABS PAYROLL    PPD ID: 0000000000",1383.31,ACH_CREDIT,6714.35,,
DEBIT,07/01/2026,"PARKSIDE APARTMENTS RENT",-1100.00,ACH_DEBIT,5331.04,,
CREDIT,06/30/2026,"NORTHWIND LABS PAYROLL    PPD ID: 0000000000",1394.80,ACH_CREDIT,6431.04,,
CREDIT,06/28/2026,"INTEREST PAYMENT",1.50,MISC_CREDIT,5036.24,,
CREDIT,06/20/2026,"TAX REFUND",412.00,ACH_CREDIT,5034.74,,
CREDIT,06/15/2026,"NORTHWIND LABS PAYROLL    PPD ID: 0000000000",1423.19,ACH_CREDIT,4622.74,,
DEBIT,06/01/2026,"PARKSIDE APARTMENTS RENT",-1100.00,ACH_DEBIT,3199.55,,
CREDIT,05/31/2026,"NORTHWIND LABS PAYROLL    PPD ID: 0000000000",1385.05,ACH_CREDIT,4299.55,,
CREDIT,05/28/2026,"INTEREST PAYMENT",3.10,MISC_CREDIT,2914.50,,
CREDIT,05/15/2026,"NORTHWIND LABS PAYROLL    PPD ID: 0000000000",1413.27,ACH_CREDIT,2911.40,,
DEBIT,05/01/2026,"PARKSIDE APARTMENTS RENT",-1100.00,ACH_DEBIT,1498.13,,
CREDIT,04/30/2026,"NORTHWIND LABS PAYROLL    PPD ID: 0000000000",1388.11,ACH_CREDIT,2598.13,,
CREDIT,04/28/2026,"INTEREST PAYMENT",1.52,MISC_CREDIT,1210.02,,
CREDIT,04/15/2026,"NORTHWIND LABS PAYROLL    PPD ID: 0000000000",1408.50,ACH_CREDIT,1208.50,,
DEBIT,04/01/2026,"PARKSIDE APARTMENTS RENT",-1100.00,ACH_DEBIT,-200.00,,
`,u=`Transaction Date,Post Date,Description,Category,Type,Amount,Memo
10/31/2026,11/01/2026,WORK CAFE,Food & Drink,Sale,-8.62,
10/29/2026,10/30/2026,WORK CAFE,Food & Drink,Sale,-15.68,
10/29/2026,10/30/2026,RIDESHARE,Travel,Sale,-18.98,
10/28/2026,10/29/2026,BAKERY,Food & Drink,Sale,-18.30,
10/27/2026,10/28/2026,BAKERY,Food & Drink,Sale,-16.06,
10/25/2026,10/26/2026,NOODLE HOUSE,Food & Drink,Sale,-21.98,
10/23/2026,10/24/2026,WORK CAFE,Food & Drink,Sale,-17.21,
10/22/2026,10/23/2026,WORK CAFE,Food & Drink,Sale,-20.86,
10/21/2026,10/22/2026,BAKERY,Food & Drink,Sale,-8.33,
10/21/2026,10/22/2026,CITY HOTEL,Travel,Sale,-63.53,
10/20/2026,10/21/2026,WORK CAFE,Food & Drink,Sale,-22.11,
10/18/2026,10/19/2026,NEIGHBORHOOD MARKET,Groceries,Sale,-56.92,
10/17/2026,10/18/2026,BAKERY,Food & Drink,Sale,-22.20,
10/15/2026,10/16/2026,WORK CAFE,Food & Drink,Sale,-21.26,
10/14/2026,10/15/2026,TRAIN TICKETS,Travel,Sale,-119.79,
10/14/2026,10/15/2026,STREAMING RENTAL,Entertainment,Sale,-12.98,
10/13/2026,10/14/2026,WORK CAFE,Food & Drink,Sale,-12.53,
10/12/2026,10/13/2026,NEIGHBORHOOD MARKET,Groceries,Sale,-84.73,
10/11/2026,10/12/2026,NEIGHBORHOOD MARKET,Groceries,Sale,-26.02,
10/10/2026,10/11/2026,NEIGHBORHOOD MARKET,Groceries,Sale,-38.22,
10/10/2026,10/10/2026,Payment Thank You-Mobile,,Payment,606.56,
10/09/2026,10/10/2026,WORK CAFE,Food & Drink,Sale,-12.73,
10/09/2026,10/10/2026,OFFICE SUPPLY,Shopping,Sale,-112.09,
10/08/2026,10/09/2026,NOODLE HOUSE,Food & Drink,Sale,-9.82,
10/07/2026,10/08/2026,NEIGHBORHOOD MARKET,Groceries,Sale,-76.46,
10/07/2026,10/08/2026,RIDESHARE,Travel,Sale,-51.52,
10/07/2026,10/08/2026,LIVE MUSIC HALL,Entertainment,Sale,-58.53,
10/05/2026,10/06/2026,NOODLE HOUSE,Food & Drink,Sale,-14.82,
10/05/2026,10/06/2026,NEIGHBORHOOD MARKET,Groceries,Sale,-46.60,
10/04/2026,10/05/2026,ONLINE MARKETPLACE,Shopping,Sale,-90.04,
10/02/2026,10/03/2026,NEIGHBORHOOD MARKET,Groceries,Sale,-46.50,
10/01/2026,10/02/2026,STREAMING RENTAL,Entertainment,Sale,-18.74,
09/29/2026,09/30/2026,NEIGHBORHOOD MARKET,Groceries,Sale,-36.23,
09/28/2026,09/29/2026,NEIGHBORHOOD MARKET,Groceries,Sale,-67.12,
09/26/2026,09/27/2026,BAKERY,Food & Drink,Sale,-12.84,
09/25/2026,09/26/2026,NOODLE HOUSE,Food & Drink,Sale,-15.64,
09/23/2026,09/24/2026,WORK CAFE,Food & Drink,Sale,-15.64,
09/21/2026,09/22/2026,NEIGHBORHOOD MARKET,Groceries,Sale,-69.72,
09/19/2026,09/20/2026,WORK CAFE,Food & Drink,Sale,-21.83,
09/16/2026,09/17/2026,BAKERY,Food & Drink,Sale,-8.07,
09/16/2026,09/17/2026,NEIGHBORHOOD MARKET,Groceries,Sale,-52.39,
09/15/2026,09/16/2026,NOODLE HOUSE,Food & Drink,Sale,-10.32,
09/13/2026,09/14/2026,BAKERY,Food & Drink,Sale,-13.53,
09/12/2026,09/13/2026,WORK CAFE,Food & Drink,Sale,-15.86,
09/10/2026,09/11/2026,WORK CAFE,Food & Drink,Sale,-16.57,
09/10/2026,09/10/2026,Payment Thank You-Mobile,,Payment,791.47,
09/09/2026,09/10/2026,NOODLE HOUSE,Food & Drink,Sale,-23.35,
09/06/2026,09/07/2026,BAKERY,Food & Drink,Sale,-10.75,
09/05/2026,09/06/2026,BAKERY,Food & Drink,Sale,-19.06,
09/05/2026,09/06/2026,OFFICE SUPPLY,Shopping,Sale,-137.43,
09/03/2026,09/04/2026,WORK CAFE,Food & Drink,Sale,-19.85,
09/02/2026,09/03/2026,BAKERY,Food & Drink,Sale,-17.16,
08/31/2026,09/01/2026,BAKERY,Food & Drink,Sale,-16.69,
08/30/2026,08/31/2026,MUSEUM PASS,Entertainment,Sale,-29.29,
08/29/2026,08/30/2026,NOODLE HOUSE,Food & Drink,Sale,-10.54,
08/29/2026,08/30/2026,NEIGHBORHOOD MARKET,Groceries,Sale,-38.34,
08/28/2026,08/29/2026,BAKERY,Food & Drink,Sale,-15.67,
08/27/2026,08/28/2026,WORK CAFE,Food & Drink,Sale,-18.01,
08/27/2026,08/28/2026,MUSEUM PASS,Entertainment,Sale,-16.82,
08/24/2026,08/25/2026,WORK CAFE,Food & Drink,Sale,-17.11,
08/24/2026,08/25/2026,LIVE MUSIC HALL,Entertainment,Sale,-8.19,
08/23/2026,08/24/2026,WORK CAFE,Food & Drink,Sale,-21.51,
08/21/2026,08/22/2026,NEIGHBORHOOD MARKET,Groceries,Sale,-25.57,
08/20/2026,08/21/2026,BAKERY,Food & Drink,Sale,-13.29,
08/17/2026,08/18/2026,WORK CAFE,Food & Drink,Sale,-13.72,
08/17/2026,08/18/2026,NEIGHBORHOOD MARKET,Groceries,Sale,-31.03,
08/16/2026,08/17/2026,NOODLE HOUSE,Food & Drink,Sale,-6.25,
08/16/2026,08/17/2026,MUSEUM PASS,Entertainment,Sale,-46.66,
08/15/2026,08/16/2026,NOODLE HOUSE,Food & Drink,Sale,-22.16,
08/15/2026,08/16/2026,STREAMING RENTAL,Entertainment,Sale,-40.76,
08/14/2026,08/15/2026,NEIGHBORHOOD MARKET,Groceries,Sale,-33.79,
08/11/2026,08/12/2026,BAKERY,Food & Drink,Sale,-8.45,
08/11/2026,08/12/2026,ONLINE MARKETPLACE,Shopping,Sale,-138.38,
08/10/2026,08/11/2026,NOODLE HOUSE,Food & Drink,Sale,-14.34,
08/10/2026,08/10/2026,Payment Thank You-Mobile,,Payment,942.62,
08/07/2026,08/08/2026,WORK CAFE,Food & Drink,Sale,-11.40,
08/04/2026,08/05/2026,NOODLE HOUSE,Food & Drink,Sale,-14.16,
08/03/2026,08/04/2026,NEIGHBORHOOD MARKET,Groceries,Sale,-43.50,
07/31/2026,08/01/2026,BAKERY,Food & Drink,Sale,-15.34,
07/30/2026,07/31/2026,BAKERY,Food & Drink,Sale,-19.38,
07/30/2026,07/31/2026,ONLINE MARKETPLACE,Shopping,Sale,-96.68,
07/29/2026,07/30/2026,MUSEUM PASS,Entertainment,Sale,-48.45,
07/28/2026,07/29/2026,NEIGHBORHOOD MARKET,Groceries,Sale,-75.91,
07/27/2026,07/28/2026,WORK CAFE,Food & Drink,Sale,-23.17,
07/27/2026,07/28/2026,STREAMING RENTAL,Entertainment,Sale,-23.39,
07/26/2026,07/27/2026,WORK CAFE,Food & Drink,Sale,-10.34,
07/26/2026,07/27/2026,OFFICE SUPPLY,Shopping,Sale,-28.86,
07/25/2026,07/26/2026,BAKERY,Food & Drink,Sale,-15.26,
07/25/2026,07/26/2026,NEIGHBORHOOD MARKET,Groceries,Sale,-49.90,
07/24/2026,07/25/2026,ONLINE MARKETPLACE,Shopping,Sale,-103.36,
07/23/2026,07/24/2026,NEIGHBORHOOD MARKET,Groceries,Sale,-45.06,
07/22/2026,07/23/2026,NOODLE HOUSE,Food & Drink,Sale,-7.93,
07/21/2026,07/22/2026,NOODLE HOUSE,Food & Drink,Sale,-22.12,
07/19/2026,07/20/2026,NOODLE HOUSE,Food & Drink,Sale,-11.86,
07/17/2026,07/18/2026,BAKERY,Food & Drink,Sale,-7.69,
07/13/2026,07/14/2026,NEIGHBORHOOD MARKET,Groceries,Sale,-75.60,
07/12/2026,07/13/2026,BAKERY,Food & Drink,Sale,-10.08,
07/12/2026,07/13/2026,STREAMING RENTAL,Entertainment,Sale,-39.09,
07/11/2026,07/12/2026,WORK CAFE,Food & Drink,Sale,-19.20,
07/11/2026,07/12/2026,NEIGHBORHOOD MARKET,Groceries,Sale,-36.00,
07/10/2026,07/10/2026,Payment Thank You-Mobile,,Payment,1794.28,
07/09/2026,07/10/2026,WORK CAFE,Food & Drink,Sale,-16.79,
07/09/2026,07/10/2026,MUSEUM PASS,Entertainment,Sale,-21.59,
07/07/2026,07/08/2026,NOODLE HOUSE,Food & Drink,Sale,-15.67,
07/07/2026,07/08/2026,NEIGHBORHOOD MARKET,Groceries,Sale,-46.24,
07/06/2026,07/07/2026,RIDESHARE,Travel,Sale,-213.36,
07/05/2026,07/06/2026,NOODLE HOUSE,Food & Drink,Sale,-15.88,
07/05/2026,07/06/2026,NEIGHBORHOOD MARKET,Groceries,Sale,-42.27,
07/04/2026,07/05/2026,BAKERY,Food & Drink,Sale,-19.99,
07/03/2026,07/04/2026,WORK CAFE,Food & Drink,Sale,-9.81,
07/02/2026,07/03/2026,TRAIN TICKETS,Travel,Sale,-28.05,
06/30/2026,07/01/2026,NEIGHBORHOOD MARKET,Groceries,Sale,-33.94,
06/29/2026,06/30/2026,NOODLE HOUSE,Food & Drink,Sale,-16.19,
06/28/2026,06/29/2026,NOODLE HOUSE,Food & Drink,Sale,-11.63,
06/28/2026,06/29/2026,ONLINE MARKETPLACE,Shopping,Sale,-80.90,
06/27/2026,06/28/2026,WORK CAFE,Food & Drink,Sale,-10.77,
06/27/2026,06/28/2026,NEIGHBORHOOD MARKET,Groceries,Sale,-42.67,
06/26/2026,06/27/2026,OFFICE SUPPLY,Shopping,Sale,-125.53,
06/25/2026,06/26/2026,BAKERY,Food & Drink,Sale,-14.83,
06/25/2026,06/26/2026,TRAIN TICKETS,Travel,Sale,-151.33,
06/24/2026,06/25/2026,WORK CAFE,Food & Drink,Sale,-16.96,
06/24/2026,06/25/2026,NEIGHBORHOOD MARKET,Groceries,Sale,-51.62,
06/23/2026,06/24/2026,NEIGHBORHOOD MARKET,Groceries,Sale,-27.16,
06/21/2026,06/22/2026,NEIGHBORHOOD MARKET,Groceries,Sale,-69.76,
06/20/2026,06/21/2026,NEIGHBORHOOD MARKET,Groceries,Sale,-55.19,
06/20/2026,06/21/2026,STREAMING RENTAL,Entertainment,Sale,-55.83,
06/19/2026,06/20/2026,STREAMING RENTAL,Entertainment,Sale,-9.88,
06/19/2026,06/20/2026,ONLINE MARKETPLACE,Shopping,Sale,-136.77,
06/17/2026,06/18/2026,OFFICE SUPPLY,Shopping,Sale,-27.96,
06/16/2026,06/17/2026,WORK CAFE,Food & Drink,Sale,-14.72,
06/14/2026,06/15/2026,WORK CAFE,Food & Drink,Sale,-7.74,
06/14/2026,06/15/2026,CITY HOTEL,Travel,Sale,-104.76,
06/11/2026,06/12/2026,BAKERY,Food & Drink,Sale,-13.12,
06/11/2026,06/12/2026,NEIGHBORHOOD MARKET,Groceries,Sale,-66.34,
06/10/2026,06/11/2026,WORK CAFE,Food & Drink,Sale,-6.27,
06/10/2026,06/11/2026,TRAIN TICKETS,Travel,Sale,-194.30,
06/10/2026,06/11/2026,OFFICE SUPPLY,Shopping,Sale,-65.72,
06/10/2026,06/10/2026,Payment Thank You-Mobile,,Payment,1575.89,
06/09/2026,06/10/2026,NEIGHBORHOOD MARKET,Groceries,Sale,-69.65,
06/08/2026,06/09/2026,NEIGHBORHOOD MARKET,Groceries,Sale,-48.43,
06/08/2026,06/09/2026,CITY HOTEL,Travel,Sale,-107.14,
06/07/2026,06/08/2026,NEIGHBORHOOD MARKET,Groceries,Sale,-41.17,
06/05/2026,06/06/2026,WORK CAFE,Food & Drink,Sale,-22.26,
06/04/2026,06/05/2026,NEIGHBORHOOD MARKET,Groceries,Sale,-71.90,
06/03/2026,06/04/2026,NEIGHBORHOOD MARKET,Groceries,Sale,-39.50,
06/03/2026,06/04/2026,LIVE MUSIC HALL,Entertainment,Sale,-56.36,
06/03/2026,06/04/2026,ONLINE MARKETPLACE,Shopping,Sale,-106.76,
06/02/2026,06/03/2026,WORK CAFE,Food & Drink,Sale,-19.67,
06/02/2026,06/03/2026,NEIGHBORHOOD MARKET,Groceries,Sale,-28.99,
06/01/2026,06/02/2026,LIVE MUSIC HALL,Entertainment,Sale,-48.17,
05/31/2026,06/01/2026,NOODLE HOUSE,Food & Drink,Sale,-16.70,
05/30/2026,05/31/2026,BAKERY,Food & Drink,Sale,-6.57,
05/30/2026,05/31/2026,NEIGHBORHOOD MARKET,Groceries,Sale,-48.82,
05/29/2026,05/30/2026,NOODLE HOUSE,Food & Drink,Sale,-19.78,
05/29/2026,05/30/2026,NEIGHBORHOOD MARKET,Groceries,Sale,-78.13,
05/27/2026,05/28/2026,WORK CAFE,Food & Drink,Sale,-21.67,
05/27/2026,05/28/2026,NEIGHBORHOOD MARKET,Groceries,Sale,-36.47,
05/27/2026,05/28/2026,MUSEUM PASS,Entertainment,Sale,-31.44,
05/26/2026,05/27/2026,NOODLE HOUSE,Food & Drink,Sale,-14.31,
05/25/2026,05/26/2026,NEIGHBORHOOD MARKET,Groceries,Sale,-52.32,
05/25/2026,05/26/2026,RIDESHARE,Travel,Sale,-141.66,
05/25/2026,05/26/2026,OFFICE SUPPLY,Shopping,Sale,-121.50,
05/23/2026,05/24/2026,NEIGHBORHOOD MARKET,Groceries,Sale,-62.00,
05/20/2026,05/21/2026,TRAIN TICKETS,Travel,Sale,-154.34,
05/17/2026,05/18/2026,BAKERY,Food & Drink,Sale,-20.71,
05/17/2026,05/18/2026,MUSEUM PASS,Entertainment,Sale,-53.66,
05/16/2026,05/17/2026,NOODLE HOUSE,Food & Drink,Sale,-12.04,
05/15/2026,05/16/2026,NOODLE HOUSE,Food & Drink,Sale,-15.86,
05/14/2026,05/15/2026,BAKERY,Food & Drink,Sale,-6.05,
05/13/2026,05/14/2026,BAKERY,Food & Drink,Sale,-6.05,
05/13/2026,05/14/2026,LIVE MUSIC HALL,Entertainment,Sale,-22.63,
05/12/2026,05/13/2026,NOODLE HOUSE,Food & Drink,Sale,-10.79,
05/11/2026,05/12/2026,NOODLE HOUSE,Food & Drink,Sale,-9.55,
05/10/2026,05/10/2026,Payment Thank You-Mobile,,Payment,934.85,
05/09/2026,05/10/2026,NEIGHBORHOOD MARKET,Groceries,Sale,-71.71,
05/08/2026,05/09/2026,NEIGHBORHOOD MARKET,Groceries,Sale,-68.73,
05/07/2026,05/08/2026,BAKERY,Food & Drink,Sale,-7.10,
05/07/2026,05/08/2026,NEIGHBORHOOD MARKET,Groceries,Sale,-71.69,
05/06/2026,05/07/2026,WORK CAFE,Food & Drink,Sale,-10.51,
05/06/2026,05/07/2026,OFFICE SUPPLY,Shopping,Sale,-50.61,
05/04/2026,05/05/2026,NEIGHBORHOOD MARKET,Groceries,Sale,-82.63,
05/03/2026,05/04/2026,BAKERY,Food & Drink,Sale,-10.70,
04/30/2026,05/01/2026,ONLINE MARKETPLACE,Shopping,Sale,-53.48,
04/29/2026,04/30/2026,WORK CAFE,Food & Drink,Sale,-11.88,
04/28/2026,04/29/2026,NOODLE HOUSE,Food & Drink,Sale,-14.67,
04/26/2026,04/27/2026,NEIGHBORHOOD MARKET,Groceries,Sale,-67.90,
04/26/2026,04/27/2026,CITY HOTEL,Travel,Sale,-130.26,
04/24/2026,04/25/2026,BAKERY,Food & Drink,Sale,-12.13,
04/23/2026,04/24/2026,BAKERY,Food & Drink,Sale,-10.22,
04/23/2026,04/24/2026,NEIGHBORHOOD MARKET,Groceries,Sale,-38.89,
04/22/2026,04/23/2026,NOODLE HOUSE,Food & Drink,Sale,-6.33,
04/22/2026,04/23/2026,MUSEUM PASS,Entertainment,Sale,-15.51,
04/21/2026,04/22/2026,BAKERY,Food & Drink,Sale,-12.32,
04/21/2026,04/22/2026,RIDESHARE,Travel,Sale,-93.65,
04/20/2026,04/21/2026,BAKERY,Food & Drink,Sale,-14.32,
04/17/2026,04/18/2026,BAKERY,Food & Drink,Sale,-7.53,
04/17/2026,04/18/2026,NEIGHBORHOOD MARKET,Groceries,Sale,-57.29,
04/17/2026,04/18/2026,MUSEUM PASS,Entertainment,Sale,-21.43,
04/16/2026,04/17/2026,BAKERY,Food & Drink,Sale,-13.02,
04/14/2026,04/15/2026,NOODLE HOUSE,Food & Drink,Sale,-18.77,
04/14/2026,04/15/2026,NEIGHBORHOOD MARKET,Groceries,Sale,-57.70,
04/13/2026,04/14/2026,BAKERY,Food & Drink,Sale,-18.81,
04/10/2026,04/11/2026,NEIGHBORHOOD MARKET,Groceries,Sale,-71.35,
04/08/2026,04/09/2026,BAKERY,Food & Drink,Sale,-15.38,
04/06/2026,04/07/2026,NEIGHBORHOOD MARKET,Groceries,Sale,-34.18,
04/06/2026,04/07/2026,STREAMING RENTAL,Entertainment,Sale,-44.50,
04/05/2026,04/06/2026,NOODLE HOUSE,Food & Drink,Sale,-7.05,
04/04/2026,04/05/2026,NEIGHBORHOOD MARKET,Groceries,Sale,-43.11,
04/03/2026,04/04/2026,WORK CAFE,Food & Drink,Sale,-19.78,
04/02/2026,04/03/2026,NEIGHBORHOOD MARKET,Groceries,Sale,-79.92,
`,s=`Details,Posting Date,Description,Amount,Type,Balance,Check or Slip #
CREDIT,10/28/2026,"INTEREST PAYMENT",1.51,MISC_CREDIT,14439.66,,
CREDIT,10/23/2026,"PAYPAL TRANSFER",582.84,ACH_CREDIT,14438.15,,
CREDIT,10/14/2026,"PAYPAL TRANSFER",472.54,ACH_CREDIT,13855.31,,
CREDIT,10/11/2026,"ZELLE FROM CLIENT",1135.20,ACH_CREDIT,13382.77,,
CREDIT,10/05/2026,"PAYPAL TRANSFER",271.11,ACH_CREDIT,12247.57,,
CREDIT,10/03/2026,"ZELLE FROM CLIENT",1556.55,ACH_CREDIT,11976.46,,
DEBIT,10/01/2026,"RIVERVIEW RENT",-850.00,ACH_DEBIT,10629.91,,
DEBIT,10/01/2026,"HEALTH PLAN PREMIUM",-210.00,ACH_DEBIT,10419.91,,
CREDIT,09/30/2026,"ZELLE FROM CLIENT",563.72,ACH_CREDIT,11479.91,,
CREDIT,09/28/2026,"INTEREST PAYMENT",3.34,MISC_CREDIT,10916.19,,
CREDIT,09/24/2026,"PAYPAL TRANSFER",698.20,ACH_CREDIT,10912.85,,
CREDIT,09/22/2026,"ZELLE FROM CLIENT",470.88,ACH_CREDIT,10214.65,,
CREDIT,09/13/2026,"ZELLE FROM CLIENT",898.02,ACH_CREDIT,9743.77,,
CREDIT,09/12/2026,"PAYPAL TRANSFER",773.28,ACH_CREDIT,8845.75,,
DEBIT,09/01/2026,"RIVERVIEW RENT",-850.00,ACH_DEBIT,8282.47,,
DEBIT,09/01/2026,"HEALTH PLAN PREMIUM",-210.00,ACH_DEBIT,8072.47,,
CREDIT,08/28/2026,"INTEREST PAYMENT",3.86,MISC_CREDIT,9132.47,,
CREDIT,08/12/2026,"STRIPE TRANSFER",1429.73,ACH_CREDIT,9128.61,,
CREDIT,08/05/2026,"PAYPAL TRANSFER",643.42,ACH_CREDIT,7698.88,,
DEBIT,08/01/2026,"RIVERVIEW RENT",-850.00,ACH_DEBIT,7265.46,,
DEBIT,08/01/2026,"HEALTH PLAN PREMIUM",-210.00,ACH_DEBIT,7055.46,,
CREDIT,07/28/2026,"INTEREST PAYMENT",4.33,MISC_CREDIT,8115.46,,
CREDIT,07/24/2026,"PAYPAL TRANSFER",608.93,ACH_CREDIT,8111.13,,
CREDIT,07/17/2026,"PAYPAL TRANSFER",822.94,ACH_CREDIT,7502.20,,
CREDIT,07/05/2026,"PAYPAL TRANSFER",1275.18,ACH_CREDIT,6679.26,,
DEBIT,07/01/2026,"RIVERVIEW RENT",-850.00,ACH_DEBIT,5614.08,,
DEBIT,07/01/2026,"HEALTH PLAN PREMIUM",-210.00,ACH_DEBIT,5404.08,,
CREDIT,06/28/2026,"INTEREST PAYMENT",4.30,MISC_CREDIT,6464.08,,
CREDIT,06/21/2026,"ZELLE FROM CLIENT",1376.28,ACH_CREDIT,6459.78,,
CREDIT,06/17/2026,"ZELLE FROM CLIENT",1224.21,ACH_CREDIT,5083.50,,
CREDIT,06/16/2026,"STRIPE TRANSFER",1361.37,ACH_CREDIT,3859.29,,
CREDIT,06/09/2026,"PAYPAL TRANSFER",452.74,ACH_CREDIT,2497.92,,
DEBIT,06/01/2026,"RIVERVIEW RENT",-850.00,ACH_DEBIT,2255.18,,
DEBIT,06/01/2026,"HEALTH PLAN PREMIUM",-210.00,ACH_DEBIT,2045.18,,
CREDIT,05/28/2026,"INTEREST PAYMENT",3.69,MISC_CREDIT,3105.18,,
CREDIT,05/18/2026,"PAYPAL TRANSFER",1204.28,ACH_CREDIT,3101.49,,
CREDIT,05/02/2026,"PAYPAL TRANSFER",960.51,ACH_CREDIT,1897.21,,
DEBIT,05/01/2026,"RIVERVIEW RENT",-850.00,ACH_DEBIT,1146.70,,
DEBIT,05/01/2026,"HEALTH PLAN PREMIUM",-210.00,ACH_DEBIT,936.70,,
CREDIT,04/28/2026,"INTEREST PAYMENT",4.48,MISC_CREDIT,1996.70,,
CREDIT,04/19/2026,"PAYPAL TRANSFER",557.94,ACH_CREDIT,1992.22,,
CREDIT,04/15/2026,"ZELLE FROM CLIENT",1594.28,ACH_CREDIT,1434.28,,
DEBIT,04/01/2026,"RIVERVIEW RENT",-850.00,ACH_DEBIT,50.00,,
DEBIT,04/01/2026,"HEALTH PLAN PREMIUM",-210.00,ACH_DEBIT,-160.00,,
`,i=[{page:"HOME",target:"plan-bar",title:"Your plan",text:"Everything you choose across the app is one plan. Save it, add another plan, and switch between them.",example:'Add "Invest more", raise Investing by $200, save, then press Compare plans.',ifMissing:""},{page:"HOME",target:"master-panel",title:"Where each month's money goes",text:"One bar for the month, from income down through taxes, loans, bills, and card spending to Savings and Investing. A wider part is more money. Click any part to open its page.",example:"If Card spending is the widest part, a cutback there frees the most for goals.",ifMissing:""},{page:"HOME",target:"month-flow",title:"This month so far",text:"What has actually come in and gone out this month, from your deposits and card.",example:`"$994 in · $550 out · $444 set aside" means $444 of this month's money is kept so far.`,ifMissing:""},{page:"HOME",target:"home-attention",title:"Needs a look",text:"Risks and reminders from every page. Each line opens the page it's about.",example:'"Card may close over 30%" leads to Card, where it says what to pay ahead.',ifMissing:""},{page:"MONTH",target:"month-calendar",title:"The month's calendar",text:"Each day shows money in (+), spending (−), bills (●), and money set aside (◆). Click a day for its detail.",example:'A day showing "● $900" is rent: check that a deposit lands before it.',ifMissing:""},{page:"MONTH",target:"month-spending",title:"Where it went",text:"Spending by category this month, against your usual pace by this day.",example:"A category at 140% of usual halfway through the month is running ahead.",ifMissing:""},{page:"MONTH",target:"month-check-in",title:"Check in",text:"Record what you actually set aside for Savings and Investing, against the plan.",example:"Planned $440, recorded $300: $140 still to move before the month ends.",ifMissing:""},{page:"BUDGET",target:"budget-month",title:"Your month",text:"Income, card spending, and the split of what's left between Savings and Investing. Income can come from your deposits or from take-home pay on Taxes.",example:"With $600 left and the split at 70%, Savings gets $420 and Investing $180.",ifMissing:""},{page:"BUDGET",target:"budget-flow",title:"Where each month's income goes",text:"Bills, card spending, and loans come out first; the rest is split between Savings and Investing. Hover a part for its amount.",example:"Adding a $200 bill shrinks Savings and Investing by $200 between them.",ifMissing:""},{page:"LOANS",target:"loans-form",title:"Add a loan",text:"Enter a loan's amount, interest rate, and years. An extra monthly payment shows how much sooner it's paid off and the interest saved.",example:"$20,000 at 6% over 10 years costs $222 a month and about $6,645 in interest.",ifMissing:""},{page:"LOANS",target:"loans-results",title:"What loans do to your plans",text:"The monthly cost, the share of your pay it takes, your budget with and without it, and when each goal is reached with and without it.",example:"Payments over 36% of pay are a heavy load by the rule lenders often use.",ifMissing:""},{page:"TAXES",target:"tax-inputs",title:"Your pay and household",text:"Pay per paycheck, how often, filing status, 401(k) and HSA, and your household for credits.",example:"$2,400 every two weeks with 6% to a 401(k): $144 of each check goes to the 401(k) before tax.",ifMissing:""},{page:"TAXES",target:"tax-where-panel",title:"Where you live and work",text:"Click your state on the map. States with city or county taxes zoom to their counties; living and working in different places is handled too.",example:"Live in New Jersey, work in Manhattan: New York taxes the pay, New Jersey credits it, and New York City's tax doesn't apply.",ifMissing:""},{page:"TAXES",target:"tax-paycheck",title:"Where each paycheck goes",text:"Take-home pay and every tax, as shares of one paycheck.",example:"Take-home 74.6% means about $746 of every $1,000 you earn reaches you.",ifMissing:"This appears once you enter your pay on Taxes."},{page:"TAXES",target:"tax-credits",title:"Tax credits and your refund",text:"Credits that lower each paycheck's tax, the refund at filing, and what the year leaves to spend: take-home plus refund.",example:"Two children can bring the Child Tax Credit of $2,200 each.",ifMissing:"This appears once you enter your pay on Taxes."},{page:"CARD",target:"card-chart",title:"Your statement forecast",text:"Bars are the most likely balance each day; boxes span the middle half of simulations and whiskers 90%. The dashed lines mark 30% and 10% of your limit.",example:"If the boxes cross the 30% line before closing day, reporting over 30% is likely.",ifMissing:""},{page:"CARD",target:"pay-ahead-panel",title:"Pay ahead?",text:"Whether to pay before the statement closes, how much for 90% odds, what it does for the balance your card reports, and what it holds back this month.",example:"Paying $197 early drops the reported balance from about 36% to about 22% of the limit.",ifMissing:"This appears once the Card has a forecast."},{page:"SAVINGS",target:"goal-overview-savings",title:"Savings goals",text:"Each goal's chance of being met by its deadline, and the month it's typically reached.",example:"On track means at least an 80% chance; at risk is 50% to 80%.",ifMissing:""},{page:"SAVINGS",target:"goal-plan-savings",title:"Your savings plan",text:"Starting balance, the monthly amount (from Budget unless you type one), and assumptions such as the account's interest rate.",example:`Unchecking "Use what's left in my budget" lets you try a different amount.`,ifMissing:""},{page:"INVESTING",target:"investing-scenarios",title:"What different markets would do",text:"Each line repeats one kind of year from your mix's history, from worst to best. Real years bounce between them. Click a line's name to hide it.",example:"If even the worst-year line clears a goal's marker, that goal is very safe.",ifMissing:"This appears once Investing has a plan."},{page:"ALLOCATION",target:"allocation-mix",title:"Your investment mix",text:"How invested money is split across asset classes. The mix sets the expected return and how much it swings.",example:"Growth averages more than Conservative but swings harder in a bad year.",ifMissing:""},{page:"COMPARE",target:"compare-pickers",title:"Compare plans",text:"Pick two saved plans to see what's different between them and what each works out to, side by side.",example:`Plan A vs "Invest more": Investing in 5 years, and each goal's month.`,ifMissing:"Save a second plan on Home to compare two."},{page:"SETTINGS",target:"settings-diagnostics",title:"Diagnostics",text:"Live checks that every page's numbers tie out with each other. A broken check shows in red in its title.",example:'"The pay stub adds up to the pay, to the cent" is one of them.',ifMissing:""},{page:"SETTINGS",target:"settings-appearance",title:"That's the tour",text:"Choose light, dark, or your computer's setting, and colorblind-friendly colors. Take the tour again from here any time.",example:"",ifMissing:""}];export{u as a,a as b,e as c,r as d,t as e,s as f,i as g,C as i,o as l,n as s};
