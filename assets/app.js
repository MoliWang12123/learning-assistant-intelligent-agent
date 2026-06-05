const chat=document.getElementById('chat');
const input=document.getElementById('userInput');
const sendBtn=document.getElementById('sendBtn');
const modeName=document.getElementById('modeName');
let currentMode='concept';
let depth='standard';

const conceptBank={
  'gdp':{aliases:['GDP','国内生产总值','名义GDP','实际GDP'],domain:'宏观经济学',core:'一国或地区在一定时期内生产的全部最终产品和服务的市场价值总和。它衡量的是“新增的最终产出”，不是所有交易额的简单相加。',logic:['一定时期：通常按季度或年度核算，反映期间产出。','最终产品：只计入最终进入使用环节的产品和服务，避免中间品重复计算。','市场价值：不同商品不能直接相加，需要用价格把数量转换为价值。','属地原则：GDP关注在本国或本地区境内形成的产出。'],formula:'支出法常写为：GDP=C+I+G+NX，其中C为居民消费，I为投资，G为政府购买，NX为净出口。',case:'面粉厂把面粉卖给面包店，面粉是中间品；面包店把面包卖给消费者，面包才作为最终产品计入GDP。若面包价格上涨但数量不变，名义GDP会上升，实际GDP则需要剔除价格因素。',mistakes:['把二手房交易总价全部计入GDP。二手资产转让不代表当期新增产出，只有中介服务费等当期服务收入可计入。','把中间品和最终品都相加，导致重复计算。','用名义GDP直接比较不同时期经济增长，忽略通货膨胀。'],compare:'名义GDP按当期价格计算，实际GDP按基期价格计算。经济增长分析一般更关注实际GDP，因为它更能反映真实产量变化。'},
  '边际效用':{aliases:['边际效用','效用递减','边际效用递减'],domain:'微观经济学',core:'边际效用是消费者每增加消费一单位商品所获得的额外满足程度。它解释的是“多一个单位”带来的变化，而不是全部消费带来的总满足。',logic:['总效用关注累计满足，边际效用关注增量满足。','在多数普通消费场景中，边际效用存在递减趋势。','消费者均衡的直观含义是：把有限收入配置到边际收益更高的用途上。'],formula:'若TU表示总效用，则边际效用MU=ΔTU/ΔQ。',case:'口渴时第一瓶水价值很高，第二瓶仍有价值，第三瓶的新增满足明显下降。这不是说水没有用，而是“新增一瓶”的价值下降。',mistakes:['把边际效用递减理解为总效用必然下降。事实上，只要边际效用为正，总效用仍会增加。','只背概念，不会在选择题中判断“新增一单位”的含义。'],compare:'边际成本关注多生产一单位的成本，边际效用关注多消费一单位的满足。两者都体现经济学中的边际分析方法。'},
  '权责发生制':{aliases:['权责发生制','应计制','收付实现制'],domain:'会计学',core:'权责发生制按照权利和责任是否已经形成来确认收入和费用，而不是单纯依据现金收付时间。',logic:['收入确认看企业是否已经完成主要履约义务并形成收款权利。','费用确认看相关资源消耗是否服务于本期收入或本期经营。','现金流入流出不等于收入费用确认。'],formula:'核心判断式：本期收入-本期费用=本期利润；现金收付只是证据之一，不是唯一标准。',case:'企业12月已完成咨询服务，客户次年1月付款。权责发生制下，收入应归属于12月；收付实现制下，则在1月体现现金流入。',mistakes:['把“收到钱”直接等同于“确认收入”。','把“付出现金”直接等同于“确认费用”。','混淆利润表与现金流量表的关注对象。'],compare:'权责发生制更适合评价经营成果，收付实现制更直观反映现金收付。考试常通过跨期业务考查二者差异。'},
  '机会成本':{aliases:['机会成本','选择成本'],domain:'经济学原理',core:'机会成本是选择某一方案时所放弃的其他可行方案中价值最高的那个。它体现资源稀缺条件下“选择必有代价”。',logic:['机会成本不一定出现在账面上。','机会成本只看被放弃的最好方案，不把所有放弃方案相加。','理性决策需要比较新增收益与新增成本。'],formula:'机会成本=被放弃的最优替代方案价值。',case:'周末8小时可以兼职赚400元，也可以复习。如果选择复习，400元就是复习的一项机会成本。',mistakes:['把所有放弃选项的价值加总。','只看现金支出，忽视时间、精力、资源占用。'],compare:'会计成本通常是显性支出，机会成本还包括隐性成本。经济利润=总收益-显性成本-隐性成本。'},
  '沉没成本':{aliases:['沉没成本'],domain:'管理经济学',core:'沉没成本是已经发生且无法由当前或未来决策收回的成本。理性决策通常不应继续被沉没成本牵引。',logic:['是否继续做一件事，应看未来新增收益和未来新增成本。','已经无法收回的投入只能作为经验信息，不能作为继续投入的充分理由。'],formula:'决策相关成本=未来会变化的成本；沉没成本不属于相关成本。',case:'买了电影票后发现电影很差，票钱不能退。是否继续看，应取决于接下来两小时的时间价值，而不是票钱已经花掉。',mistakes:['因为已经投入很多，所以继续投入。','把沉没成本当作未来决策必须补回的成本。'],compare:'机会成本看放弃了什么，沉没成本看已经发生且收不回什么。'},
  '资产负债表':{aliases:['资产负债表','会计恒等式','资产等于负债加所有者权益'],domain:'财务会计',core:'资产负债表反映企业某一特定日期的财务状况，呈现企业拥有什么、欠什么以及所有者享有什么权益。',logic:['资产是企业控制的资源，预期能带来经济利益。','负债是过去事项形成的现时义务。','所有者权益是资产扣除负债后的剩余权益。'],formula:'资产=负债+所有者权益。',case:'企业拥有现金、存货和设备，同时存在银行借款和应付账款，剩余部分归属于所有者权益。',mistakes:['把资产负债表理解为一段时期的经营成果。它是时点报表。','把利润表项目直接混入资产负债表项目。'],compare:'资产负债表看“时点存量”，利润表看“期间成果”，现金流量表看“现金流动”。'},
  'npv':{aliases:['NPV','净现值','现值'],domain:'公司金融',core:'净现值是把项目未来现金流按照资本成本折现后，与初始投资比较得到的价值增量。NPV为正，说明项目预计能为投资者创造超过资本成本的价值。',logic:['现金流发生在不同时间，不能直接相加。','折现率通常反映资金时间价值和项目风险。','NPV强调价值创造，优先于单纯回收期判断。'],formula:'NPV=Σ CF_t/(1+r)^t-初始投资。',case:'一个项目初始投入100万元，未来现金流折现后价值为118万元，则NPV为18万元，表示项目在给定折现率下具有增值空间。',mistakes:['用会计利润替代现金流。','忽略折现率变化对项目价值的影响。','只看回收期短，不判断长期现金流价值。'],compare:'IRR是使NPV等于0的折现率。互斥项目比较时，NPV通常比IRR更稳健。'},
  'irr':{aliases:['IRR','内部收益率'],domain:'公司金融',core:'内部收益率是使项目净现值等于零的折现率，可理解为项目自身能够提供的预期收益率。',logic:['若IRR高于资本成本，项目通常可接受。','非常规现金流可能产生多个IRR。','互斥项目不能只按IRR排序，还要看项目规模和NPV。'],formula:'求r使Σ CF_t/(1+r)^t-初始投资=0。',case:'若项目IRR为12%，企业资本成本为8%，项目收益率覆盖资金成本后仍有剩余空间。',mistakes:['把IRR当作必然实现的收益率。','在互斥项目中只选IRR最高者，忽视NPV更大的项目。'],compare:'NPV回答“能创造多少价值”，IRR回答“收益率大约是多少”。'},
  '弹性':{aliases:['需求价格弹性','价格弹性','弹性'],domain:'微观经济学',core:'需求价格弹性衡量价格变动引起需求量变动的敏感程度。它解释价格变化后销售收入和消费者购买量如何调整。',logic:['弹性大于1，需求量对价格较敏感。','弹性小于1，需求量对价格较不敏感。','企业定价要结合弹性判断涨价或降价对总收入的影响。'],formula:'需求价格弹性=需求量变动百分比/价格变动百分比，通常取绝对值分析。',case:'奢侈品替代品多，价格上涨后需求下降明显；生活必需品替代性较弱，需求变化较小。',mistakes:['只看斜率，不看百分比变化。','认为涨价一定增加收入，忽略需求下降。'],compare:'价格弹性看价格影响需求，收入弹性看收入影响需求，交叉弹性看一种商品价格影响另一种商品需求。'},
  '通货膨胀':{aliases:['通货膨胀','CPI','物价上涨'],domain:'宏观经济学',core:'通货膨胀是一般价格水平持续上升的现象。它不是个别商品涨价，而是价格水平在较广范围内持续上行。',logic:['CPI常用于衡量居民消费价格变化。','温和通胀与恶性通胀对经济含义不同。','通胀会影响实际购买力、利率、工资和投资决策。'],formula:'实际利率≈名义利率-通货膨胀率。',case:'名义工资上涨5%，物价上涨7%，实际购买力反而下降。',mistakes:['把单个商品涨价等同于通货膨胀。','只看名义收入，不看实际收入。'],compare:'通货紧缩是一般价格水平持续下降，可能伴随需求不足和债务负担上升。'}
};

const fallbackConcepts=['边际成本','货币政策','财政政策','比较优势','外部性','公共品','信息不对称','利润表','现金流量表','杜邦分析','资本结构','CAPM','WACC','审慎性原则','配比原则'];
function escapeHtml(s){return String(s).replace(/[&<>\"]/g,m=>({'&':'&amp;','<':'&lt;','>':'&gt;','\"':'&quot;'}[m]));}
function textHtml(s){let x=escapeHtml(s).replace(/\n\n/g,'</p><p>').replace(/\n/g,'<br>');return `<p>${x}</p>`}
function addMessage(role,html){const wrap=document.createElement('div');wrap.className=`msg ${role}`;const avatar=document.createElement('div');avatar.className='avatar';avatar.textContent=role==='bot'?'财':'你';const bubble=document.createElement('div');bubble.className='bubble';bubble.innerHTML=html;if(role==='user'){wrap.appendChild(bubble);wrap.appendChild(avatar)}else{wrap.appendChild(avatar);wrap.appendChild(bubble)}chat.appendChild(wrap);chat.scrollTop=chat.scrollHeight}
function matchConcept(q){const low=q.toLowerCase();for(const [key,item] of Object.entries(conceptBank)){if(item.aliases.some(a=>low.includes(a.toLowerCase()))) return item}return null}
function conceptAnswer(q){const item=matchConcept(q);if(item){let html=`<h3>${item.aliases[0]}：从定义到题目应用</h3><div class="tag-row"><span class="tag">${item.domain}</span><span class="tag">核心概念</span><span class="tag">可直接复习</span></div>`;
html+=`<h4>一、概念定位</h4><p>${item.core}</p>`;
html+=`<h4>二、分析逻辑</h4><ol>${item.logic.map(x=>`<li>${x}</li>`).join('')}</ol>`;
html+=`<div class="grid2"><div class="mini"><b>公式或判断式</b>${item.formula}</div><div class="mini"><b>通俗案例</b>${item.case}</div></div>`;
html+=`<h4>三、易错点</h4><ul>${item.mistakes.map(x=>`<li>${x}</li>`).join('')}</ul>`;
html+=`<h4>四、延伸比较</h4><p>${item.compare}</p>`;
if(depth==='exam') html+=`<h4>五、应试抓手</h4><p>选择题先找关键词，计算题先写判断式，论述题按“定义-机制-案例-结论”展开。遇到相近概念时，优先比较确认依据、适用场景和分析对象。</p>`;
if(depth==='research') html+=`<h4>五、研究延伸</h4><p>可把该概念放入“变量定义-机制解释-经验证据”的框架中使用。例如先界定概念，再说明它影响企业、居民或市场行为的渠道，最后选择可观测指标进行验证。</p>`;
return html}
return `<h3>财经概念深度拆解</h3><p>这个问题可以按“概念边界-作用机制-案例验证-易错比较”的路径处理。若是经济学概念，先判断它解释的是资源配置、价格形成还是行为选择；若是会计概念，先判断它解决的是确认、计量、记录还是报告；若是金融概念，先判断它围绕现金流、风险、收益还是估值展开。</p><div class="grid2"><div class="mini"><b>建议输入</b>${fallbackConcepts.slice(0,8).join('、')}</div><div class="mini"><b>输出结构</b>定义、公式、案例、易错点、考试表达</div></div>`}

function detectExam(q){if(/证券|从业/.test(q))return '证券从业资格';if(/初级会计|会计初级/.test(q))return '初级会计';if(/微观/.test(q))return '微观经济学期末';if(/宏观/.test(q))return '宏观经济学期末';if(/金融/.test(q))return '金融学课程考试';if(/会计/.test(q))return '会计学课程考试';return '财经课程备考'}
function getWeeks(q){const m=q.match(/(\d+)\s*周/);if(m)return Math.max(1,Math.min(12,Number(m[1])));if(/基础一般|零基础/.test(q))return 6;if(/期末|考前/.test(q))return 3;return 4}
function planRows(subject,weeks){const bank={
 '初级会计':[['会计基础与经济法框架','会计要素、会计等式、借贷记账法、法律关系主体','能独立画出账户结构，完成基础分录'],['资产、负债与所有者权益','货币资金、存货、固定资产、应付职工薪酬、应交税费','每天完成一组分录题，标注错因'],['收入费用利润与税法','收入确认、期间费用、利润形成、增值税和所得税','整理高频税率、期限和责任主体'],['真题与错题压缩','近年真题、模拟卷、跨章节综合题','限时训练，错题回做正确率达到85%以上']],
 '证券从业资格':[['金融市场基础','市场主体、金融工具、发行交易制度、债券股票基金','完成知识框架图和章节练习'],['证券法律法规','适当性管理、信息披露、从业人员规范、违规责任','把“主体-行为-责任”整理成清单'],['投资产品与交易机制','股票、债券、基金、衍生品、交易规则','用对比表区分产品风险收益特征'],['章节题强化','按模块刷题，统计低分章节','低于70%的章节回到教材重学'],['模拟卷训练','整卷限时，训练题感和时间分配','连续两套模拟卷达到合格线以上'],['考前压缩','错题、法规关键词、公式和易混概念','只看错题本和框架图，不再盲目扩展']],
 '微观经济学期末':[['供求与弹性','需求供给、均衡价格、价格弹性、税收归宿','能画图解释价格管制和税收影响'],['消费者与生产者理论','效用、预算线、成本曲线、利润最大化','会推导边际条件并解释经济含义'],['市场结构','完全竞争、垄断、垄断竞争、寡头','比较不同市场的价格、产量和效率'],['市场失灵','外部性、公共品、信息不对称、政府干预','能用案例写出论述题答案']],
 '宏观经济学期末':[['国民收入核算','GDP、CPI、失业率、名义与实际变量','会区分名义量与实际量'],['总需求总供给','消费、投资、财政政策、货币政策','能画AD-AS图解释冲击'],['开放经济与增长','汇率、净出口、经济增长、通胀失业关系','能解释政策影响方向'],['综合题训练','计算题、图形题、论述题','按题型整理模板']]
};
let arr=bank[subject]||bank['微观经济学期末'];let rows=[];for(let i=0;i<weeks;i++){let base=arr[i%arr.length];rows.push([`第${i+1}周`,base[0],base[1],base[2]])}return rows}
function planAnswer(q){const subject=detectExam(q);const weeks=getWeeks(q);const rows=planRows(subject,weeks);let html=`<h3>${subject}：${weeks}周阶段性学习路径</h3><p>规划采用“框架建立-重点突破-题目训练-错题压缩”的顺序。前期解决不会学的问题，中期解决不会做题的问题，后期解决会但不稳的问题。</p>`;
html+=`<table><thead><tr><th>阶段</th><th>核心任务</th><th>学习范围</th><th>检验方式</th></tr></thead><tbody>${rows.map(r=>`<tr><td>${r[0]}</td><td>${r[1]}</td><td>${r[2]}</td><td>${r[3]}</td></tr>`).join('')}</tbody></table>`;
html+=`<h4>每日执行模板</h4><ul><li>30分钟：教材或讲义回看，只处理一个知识单元。</li><li>60分钟：配套习题训练，错题必须写出错因。</li><li>20分钟：复述知识点，用自己的话解释概念或公式。</li><li>10分钟：更新错题清单，把问题归入概念不清、公式不会、审题失误或记忆遗漏。</li></ul>`;
html+=`<div class="grid2"><div class="mini"><b>优先级</b>高频章节和错题优先，其次是低频细节。时间不足时不要平均用力。</div><div class="mini"><b>验收标准</b>阶段测试正确率稳定在75%以上，考前模拟卷达到目标分数线以上。</div></div>`;
if(depth==='exam') html+=`<h4>冲刺策略</h4><p>最后一周不建议重新铺开教材，应以错题本、公式表、法规关键词和真题卷为主。错题重做时不要只看答案，要写出“为什么错”和“下次如何识别”。</p>`;
return html}

function paperTopic(q){if(/数字普惠|普惠金融/.test(q))return '数字普惠金融对中小企业融资约束的影响';if(/绿色金融|ESG/.test(q))return '绿色金融对企业ESG表现的影响';if(/会计信息|融资成本/.test(q))return '会计信息质量对企业融资成本的影响';if(/乡村|农村|共同富裕/.test(q))return '农村金融发展对居民收入增长的影响';return '财经类毕业论文选题设计'}
function paperAnswer(q){const topic=paperTopic(q);let html=`<h3>${topic}：论文前期设计方案</h3><p>该方向适合本科财经论文，因为它可以同时形成政策背景、理论机制、变量设计和实证检验路径。选题应控制在一个明确关系上，避免把“数字经济、金融发展、企业绩效、区域差异”全部堆在同一题目中。</p>`;
html+=`<h4>一、可选题目</h4><ol><li>${topic}研究</li><li>${topic}的机制检验与异质性分析</li><li>${topic}：基于地区或企业样本的经验研究</li></ol>`;
html+=`<h4>二、检索关键词</h4><div class="tag-row"><span class="tag">数字普惠金融</span><span class="tag">融资约束</span><span class="tag">中小企业</span><span class="tag">企业绩效</span><span class="tag">信息不对称</span><span class="tag">面板数据</span><span class="tag">机制效应</span><span class="tag">异质性分析</span></div>`;
html+=`<h4>三、研究变量与逻辑</h4><table><thead><tr><th>类型</th><th>变量示例</th><th>设计说明</th></tr></thead><tbody><tr><td>解释变量</td><td>数字普惠金融发展水平</td><td>可从覆盖广度、使用深度、数字化程度等维度理解</td></tr><tr><td>被解释变量</td><td>融资约束程度</td><td>可用融资约束指数、财务费用压力或现金流敏感性等指标刻画</td></tr><tr><td>控制变量</td><td>企业规模、资产负债率、盈利能力、成长性、行业与年份</td><td>用于降低遗漏变量造成的偏误</td></tr><tr><td>机制变量</td><td>信息透明度、融资渠道、经营现金流</td><td>用于解释影响为何发生</td></tr></tbody></table>`;
html+=`<h4>四、基本模型思路</h4><p>可以构建面板回归框架：融资约束=α+β×数字普惠金融+控制变量+年份效应+个体效应+误差项。若β显著为负，可解释为数字普惠金融发展有助于缓解融资约束。后续可加入机制变量或分组回归，考察不同地区、不同规模企业之间的差异。</p>`;
html+=`<h4>五、论文大纲</h4><ol><li>绪论：研究背景、研究意义、研究内容与技术路线。</li><li>文献综述：数字普惠金融、融资约束及二者关系研究。</li><li>理论分析与研究假设：从信息不对称、交易成本、金融可得性角度提出假设。</li><li>研究设计：样本来源、变量定义、模型设定。</li><li>实证结果：描述性统计、基准回归、稳健性检验、机制与异质性分析。</li><li>结论与建议：总结发现，提出面向企业、金融机构和监管部门的建议。</li></ol>`;
if(depth==='research') html+=`<h4>六、提升质量的做法</h4><p>论文不要只停留在相关性描述。建议补充理论机制图、变量定义表、稳健性检验和异质性分析。若数据条件有限，也可以把实证部分弱化为案例分析，但要保证材料来源清楚、逻辑链条完整。</p>`;
return html}
function route(q){if(/计划|备考|考试|周|学习路径|初级会计|证券从业|期末|复习/.test(q))return planAnswer(q);if(/论文|选题|文献|关键词|大纲|毕业|变量|模型|假设/.test(q))return paperAnswer(q);if(currentMode==='plan')return planAnswer(q);if(currentMode==='paper')return paperAnswer(q);return conceptAnswer(q)}
function send(){const q=input.value.trim();if(!q)return;addMessage('user',textHtml(q));input.value='';setTimeout(()=>addMessage('bot',route(q)),180)}
sendBtn.addEventListener('click',send);input.addEventListener('keydown',e=>{if(e.key==='Enter'&&!e.shiftKey){e.preventDefault();send()}});
document.querySelectorAll('.mode-btn').forEach(btn=>btn.addEventListener('click',()=>{document.querySelectorAll('.mode-btn').forEach(b=>b.classList.remove('active'));btn.classList.add('active');currentMode=btn.dataset.mode;modeName.textContent=btn.querySelector('b').textContent;addMessage('bot',`<h3>${btn.querySelector('b').textContent}</h3><p>已切换到该功能。请直接输入任务，系统会按当前功能组织结果，也会根据关键词自动识别具体需求。</p>`)}));
document.querySelectorAll('.depth').forEach(btn=>btn.addEventListener('click',()=>{document.querySelectorAll('.depth').forEach(b=>b.classList.remove('active'));btn.classList.add('active');depth=btn.dataset.depth;addMessage('bot',`<h3>分析深度：${btn.textContent}</h3><p>后续回复将按该深度展开。标准模式重在清晰，应试模式强化题型和易错点，研究模式强化变量、机制和论文表达。</p>`)}));
document.querySelectorAll('.sample,.chips button').forEach(btn=>btn.addEventListener('click',()=>{input.value=btn.dataset.text;send()}));
addMessage('bot',`<h3>欢迎使用财经学习智能体</h3><p>你可以输入财经概念、考试方向或论文主题。系统会自动判断任务类型，并给出结构化结果。</p><div class="grid2"><div class="mini"><b>适合场景</b>课前预习、期末复习、证书备考、论文开题前准备。</div><div class="mini"><b>推荐问法</b>说明你的课程、时间、基础和目标，结果会更贴合。</div></div>`);
(function(){const p=new URLSearchParams(location.search);const d=p.get('demo');const map={concept:'GDP与名义GDP、实际GDP有什么区别？请结合通货膨胀解释。',plan:'我准备证券从业考试，基础一般，给我6周学习路径，每周要有任务和检验方式。',paper:'财经毕业论文想写数字普惠金融对中小企业融资约束的影响，请给出选题、关键词、变量设计、模型和论文大纲。'};if(map[d]){setTimeout(()=>{input.value=map[d];send()},400)}})();
