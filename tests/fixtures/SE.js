/* Invented course for tests only. It uses every kind of record the engine supports.
   "long" is a full lecture with segments inside it. "short" is one extracted clip starting at 0. */
defineCourse({
 schema:1,id:'se',subject:'SE',version:'1.0.0',title:'Sample course',source:'Sample educators',target:'65+/70',
 educators:[{id:'one',name:'Educator One'},{id:'two',name:'Educator Two'}],
 sources:[{id:'full',kind:'youtube',ref:'AAAAAAAAAAA',educator:'one',title:'Full lecture'},{id:'cut',kind:'upload',educator:'two',title:'Extracted clip'}],
 media:{'se-long':{title:'Full lecture',source:'full',duration:20010},'se-short':{title:'Extracted clip',source:'cut',duration:30},'se-draft':{title:'Unpublished video'}},
 video:'se-long',
 resources:{book:{title:'Sample book',label:'Sample book',url:'https://example.com/book.pdf',pages:9}},
 syllabus:{source:'Sample syllabus',items:[{unit:1,title:'First item',lessons:['se-l01']},{unit:1,title:'Second item',lessons:['se-l01','se-l02']},{unit:2,title:'Item nobody teaches',lessons:[]}]},
 pyqClips:{},
 units:[
  {id:'se-u1',title:'First unit',lessons:[
   {id:'se-l01',title:'Two files in one lesson',resources:[{to:'book',page:2}],
    topics:[{id:'se-l01-t1',title:'Topic with recall',quiz:{q:'Pick the second answer.',options:['First','Second'],correct:1,why:'It is the second.'}},{id:'se-l01-t2',title:'Topic without recall'}],
    clips:[{id:'se-l01-0',start:100,end:106},{id:'se-l01-1',asset:'se-short',start:0,end:30,sourceStart:900,sourceEnd:930}],
    practice:{prompt:'Explain the first unit.',solution:'A model answer.'}},
   {id:'se-l02',title:'Video only',clips:[{id:'se-l02-0',start:200,end:260}]},
   {id:'se-l03',title:'Reading only',notice:'Read pages 3 and 4.',resources:[{to:'book',page:3}]}],
   test:{id:'test-1',title:'First unit test',pass:8,questions:[{q:'Question one',a:'Guide one',marks:5},{q:'Question two',a:'Guide two',marks:5}]}},
  {id:'se-u2',title:'Second unit',lessons:[{id:'se-l04',title:'Unpublished video',clips:[{id:'se-l04-0',asset:'se-draft',start:0,end:10}]}]}
 ],
 questions:[{id:'se-q1',unit:2,kind:'Expected',marks:5,q:'An original question.',a:'An original answer.'}],
 mocks:[{id:'se-mock-1',title:'Sample mock',minutes:30,pass:3,groups:[{title:'Group A',choose:1,marks:5,questions:[{id:'a1',q:'Mock one',a:'Guide'},{id:'a2',q:'Mock two',a:'Guide'}]}]}]
});
