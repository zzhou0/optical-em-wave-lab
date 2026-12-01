const chapters = [
  {id:'c1',no:'C1',title:'麦克斯韦方程与统一工具',short:'场论基础',desc:'用散度、旋度、本构关系与边界条件建立全课统一工具箱。',source:'第1章1–9节课件 + 课程笔记',topics:[
    {id:'c1-maxwell',title:'宏观麦克斯韦方程组',summary:'区分自由源、束缚响应与位移电流，明确每条方程的积分图像。',formula:'∇×H = J + ∂D/∂t',meaning:'变化的电场与传导电流共同激发磁场；位移电流保证电荷连续性。',pitfalls:['把 D=εE 当作任何材料中都成立','忘记时谐约定会改变 i 的符号']},
    {id:'c1-boundary',title:'边界条件的统一推导',summary:'从积分形式取无限小回路或薄柱极限，得到切向与法向关系。',formula:'n×(E₂−E₁)=0； n·(D₂−D₁)=ρₛ',meaning:'切向条件来自旋度方程，法向条件来自散度方程。',pitfalls:['无自由面电荷不等于 D 法向分量为零','理想导体边界是一般条件的特殊极限']}
  ]},
  {id:'c2',no:'C2',title:'无限大均匀介质',short:'均匀介质',desc:'从无边界的本征平面波出发，建立波矢、场、能流、群速度与偏振语言。',source:'第2章1–8节课件 + C2 对照笔记',topics:[
    {id:'c2-plane',title:'单色平面波与波阻抗',summary:'用旋度方程确定 E、H、K 的横向正交关系与能流方向。',formula:'K²=ω²με； H=η⁻¹ K̂×E； η=√(μ/ε)',meaning:'介质的 μ、ε 同时决定传播常数和 E/H 的幅度比。',pitfalls:['K 是波矢大小，K̂ 才是单位方向','瞬时坡印廷矢量与时间平均值相差因子']},
    {id:'c2-group',title:'相速度、群速度与色散',summary:'用窄带波包展开理解载波相位与包络传播。',formula:'vφ=ω/K； vg=dω/dK=c/(n+ω dn/dω)',meaning:'相速度追踪等相位面；群速度追踪窄带包络，在透明弱色散区常接近能量速度。',pitfalls:['不能由 vφ>c 推出信息超光速','材料色散与波导几何色散要分开']},
    {id:'c2-pol',title:'偏振椭圆与 Jones 矢量',summary:'由两个正交分量的幅度比与相位差判断线偏振、圆偏振和椭圆偏振。',formula:'J=(Aₓ, Aᵧeⁱδ)ᵀ； J₁†J₂=0',meaning:'总体相位不改变偏振态；复共轭内积定义正交偏振。',pitfalls:['旋向依赖观察方向和时间约定','s/p 是相对入射面定义，不等同于 x/y']}
  ]},
  {id:'c3',no:'C3',title:'分层介质中的传播',short:'分层介质',desc:'从单界面相位匹配到 Fresnel 系数、全反射、薄膜干涉与特征矩阵。',source:'第3章1–4节课件 + C3 完整推导',topics:[
    {id:'c3-fresnel',title:'相位匹配与 Fresnel 系数',summary:'先守住 ω 与切向波矢，再用切向场连续解振幅系数。',formula:'K∥=K′∥=K″∥； n₁sinθᵢ=n₂sinθₜ',meaning:'界面沿切向平移不变，因此所有波必须共享同一切向相位。',pitfalls:['p 偏振的电场基矢随传播方向改变','振幅透射系数平方不直接等于功率透射率']},
    {id:'c3-tir',title:'全反射、倏逝波与 GH 位移',summary:'法向波矢变成虚数后，透射侧沿界面有相位、法向只有衰减。',formula:'κ=K√(sin²θ−n₂₁²)； Zₘ=1/κ； ⟨S_z⟩=0',meaning:'没有平均法向能流不等于透射侧没有场；倏逝场仍可耦合与探测。',pitfalls:['必须选择随 z 增大衰减的根','全反射的 |r|=1 不代表反射相位为零']},
    {id:'c3-film',title:'单层膜与多层膜',summary:'把每次界面反射与层内传播相位合并为总反射或特征矩阵。',formula:'r=(r₀₁+r₁₂e⁻ⁱδ)/(1+r₀₁r₁₂e⁻ⁱδ)',meaning:'分母是无穷多次往返的几何级数；干涉条件来自相对相位。',pitfalls:['δ 通常是往返相位，不是单程相位','界面相位跃变必须并入总相位']}
  ]},
  {id:'c4',no:'C4',title:'金属中的传播',short:'金属',desc:'用复介电常数和复波矢统一描述吸收、趋肤效应、金属反射与色散。',source:'第4章1–7节课件 + Drude/SPP 课堂补充',topics:[
    {id:'c4-complex',title:'复介电常数与吸收',summary:'把传导电流并入介电响应，读出相位传播与振幅衰减。',formula:'ε̃=ε−iσ/ω； K̃=k₀(n−inκ)',meaning:'复波矢实部控制等相位面，虚部控制等幅面；符号必须与 e^{iωt} 约定配套。',pitfalls:['场幅衰减长度是强度衰减长度的两倍','不能只看复折射率虚部而不核对时间约定']},
    {id:'c4-skin',title:'良导体与趋肤深度',summary:'在 σ≫ωε 时对复波数和表面阻抗作渐近近似。',formula:'δ=√(2/ωμσ)； K̃≈(1−i)/δ',meaning:'频率、磁导率或电导率越大，场越集中在金属表面。',pitfalls:['良导体是频率相关判据','趋肤深度通常指场幅降到 1/e']},
    {id:'c4-model',title:'Lorentz、Drude 与 SPP',summary:'从受迫振子和自由电子模型连接微观运动、色散、吸收与表面模式。',formula:'εᵣ≈ε∞−ωₚ²/(ω²−iγω)',meaning:'金属负介电实部可与介质界面共同支持束缚表面等离激元。',pitfalls:['Drude 是 Lorentz 在回复力为零时的极限','SPP 需要 p 偏振才能满足场结构']}
  ]},
  {id:'c5',no:'C5',title:'金属波导中的传播',short:'金属波导',desc:'由理想导体边界把横向波数离散化，理解 TE/TM 模、截止与几何色散。',source:'第5章1–4节课件 + C5 场解笔记',topics:[
    {id:'c5-mode',title:'TE、TM、TEM 与纵向分量',summary:'先求 E_z 或 H_z 的二维本征问题，再用旋度方程恢复横场。',formula:'K_z²=K²−K_c²',meaning:'横向驻波消耗一部分总波数；剩余的 K_z 决定轴向传播。',pitfalls:['TE 指 E_z=0，不是没有纵向场','空心单连通金属管不能支持 TEM']},
    {id:'c5-rect',title:'矩形波导与 TE₁₀ 主模',summary:'由金属壁切向电场为零得到正弦/余弦本征函数和离散截止频率。',formula:'K_c²=(mπ/a)²+(nπ/b)²',meaning:'尺寸越大，最低截止频率越低；TE₁₀ 在 a>b 时通常最先传播。',pitfalls:['TE₀₀ 不存在','TM 模两个指标都不能为零']},
    {id:'c5-speed',title:'截止、速度与波阻抗',summary:'比较截止上下的 K_z 根，联系相速度、群速度与 TE/TM 阻抗。',formula:'vφv_g=v²； Z_TE=ωμ/K_z； Z_TM=K_z/(ωε)',meaning:'接近截止时相速度增大、群速度减小，但二者乘积固定。',pitfalls:['截止下是倏逝而非正常传播','TE 与 TM 阻抗随截止的趋势相反']}
  ]},
  {id:'c6',no:'C6',title:'介质波导中的传播',short:'介质波导',desc:'用全反射束缚场，从薄膜导模到光纤矢量模、LP 近似与单模条件。',source:'第6章1–11节课件 + C6 分层场解',topics:[
    {id:'c6-film',title:'三层薄膜导模',summary:'芯层振荡、包层衰减，四个边界条件共同给出离散有效折射率。',formula:'k₀n_clad < β < k₀n_core； n_eff=β/k₀',meaning:'β 同时要保证芯层能传播、包层只能倏逝。',pitfalls:['TE/TM 特征方程的介电常数权重不同','不对称波导的基模也可能有截止']},
    {id:'c6-resonance',title:'横向谐振与模式数',summary:'把一次往返的传播相位和两次全反射相移配平为 2π 整数倍。',formula:'ph=mπ+arctan(Q₂/p)+arctan(Q₃/p)',meaning:'导模就是横向自洽的驻波；射线法与严格场解描述同一本征条件。',pitfalls:['2ph 是往返传播相位','求根必须保持反正切分支连续']},
    {id:'c6-fiber',title:'阶跃光纤与 LP 模',summary:'用 u、w、V 归一化芯区振荡与包层衰减，弱导下归并为 LP 模。',formula:'V=k₀a·NA； V²=u²+w²； 单模 V<2.405',meaning:'V 同时编码波长、芯径和折射率差，是估算模式数的核心参数。',pitfalls:['HE₁₁/LP₀₁ 无非零截止','NA 公式默认外界与弱导等条件']}
  ]},
  {id:'c7',no:'C7',title:'晶体中的传播',short:'晶体',desc:'把标量介电常数推广为张量，区分波法线、能流、o/e 光与几何示性面。',source:'第7章1–4节课件 + 11月录音笔记',topics:[
    {id:'c7-tensor',title:'介电张量与对称性',summary:'用晶体对称操作约束二阶介电张量，并在主轴系对角化。',formula:'T εᵣ Tᵀ=εᵣ； εᵣ=diag(n₁²,n₂²,n₃²)',meaning:'材料对称性先于求解，直接决定哪些耦合分量必须为零。',pitfalls:['结晶学轴不一定等于介电主轴','张量变换要同时变换两个指标']},
    {id:'c7-eigen',title:'晶体本征波与五个矢量',summary:'在各向异性介质中辨认 K、E、D、H、S 的几何关系。',formula:'K×E=ωμ₀H； K×H=−ωD',meaning:'D、H 与 K 横向，但 E 可有纵向分量，因此 S 通常不平行 K。',pitfalls:['不能沿用各向同性介质的 E⊥K','相速度方向沿 K，能量方向沿 S']},
    {id:'c7-uniaxial',title:'单轴晶体 o/e 光与走离',summary:'o 光折射率恒定；e 光折射率随波法线方向变化并产生能流走离。',formula:'1/n_e²(θ)=cos²θ/n_o²+sin²θ/n_e²',meaning:'e 光的波矢面非球面，所以曲面法线（能流）与半径（波矢）不平行。',pitfalls:['主值 n_e 与方向相关的 n_e(θ) 不是同一个量','走离角是 S 与 K 的夹角，不是两束波矢夹角']}
  ]}
];

const comparisons = {
  polarization:{title:'s / p 与 TE / TM：先问“相对哪个平面”',cards:[['s / p','界面问题','s：E 垂直入射面；p：E 平行入射面。'],['TE / TM','波导问题','TE：E_z=0；TM：H_z=0，z 是传播轴。'],['关键提醒','命名不是通用同义词','只有坐标与几何恰好对应时，才可能建立一一映射。']],rows:[['比较维度','s 偏振','p 偏振','TE 模','TM 模'],['参照平面/轴','入射面','入射面','传播轴 z','传播轴 z'],['为零的场分量','入射面内 E 分量','垂直入射面 E 分量','E_z','H_z'],['典型现象','Fresnel r_s','Brewster 角、SPP','金属波导 TE₁₀','金属/介质波导 TM'],['最易错','把 s 当作水平','忽略反射后基矢方向','误写成 H_z=0','忘记 E_z≠0']]},
  boundary:{title:'边界条件：切向看旋度，法向看散度',cards:[['E 切向','法拉第定律','普通界面 n×(E₂−E₁)=0。'],['H 切向','安培–麦克斯韦定律','n×(H₂−H₁)=J_s。'],['D / B 法向','高斯定律','n·(D₂−D₁)=ρ_s，n·(B₂−B₁)=0。']],rows:[['量','一般界面','无自由面源','理想导体外表面'],['E 切向','连续','连续','为 0'],['H 切向','跳变量为 J_s','连续','等于表面电流关系'],['D 法向','跳变量为 ρ_s','连续','由表面电荷决定'],['B 法向','连续','连续','通常为 0（理想导体内部场为零）'],['使用提醒','先写法向方向','连续≠数值为零','是一般边界的极限']]},
  velocity:{title:'速度概念：追踪对象不同',cards:[['相速度 vφ','等相位面','vφ=ω/K，方向沿波法线。'],['群速度 vg','窄带包络','vg=dω/dK；有色散时需谨慎解释。'],['能流速度','能量输运','通常由 ⟨S⟩/⟨w⟩ 定义，晶体中方向可偏离 K。']],rows:[['维度','相速度','群速度','能流速度'],['追踪对象','载波相位','窄带包络','电磁能量'],['公式','ω/K','dω/dK','⟨S⟩/⟨w⟩'],['均匀无色散介质','相等','相等','相等'],['金属波导','可大于介质波速','低于介质波速','与群速度一致（无损）'],['晶体','沿 K','一般需色散面梯度','沿 S，可走离']]},
  waveguide:{title:'金属波导与介质波导：边界机制不同',cards:[['金属波导','导体边界','切向 E=0，横向驻波离散。'],['介质波导','全反射束缚','芯层振荡，包层倏逝。'],['共同点','二维本征问题','都得到离散 β、截止与几何色散。']],rows:[['维度','金属波导','介质波导'],['束缚机制','理想导体反射','全反射 / 折射率导引'],['边界条件','金属壁切向 E=0','E_t、H_t 连续'],['横向场','截面内正弦/余弦或 Bessel','芯层振荡、包层指数/Bessel K 衰减'],['TEM','多导体结构可有','可存在近似 TEM/混合模'],['最低模','矩形 TE₁₀','薄膜 TE₀；光纤 HE₁₁/LP₀₁']]},
  crystal:{title:'o 光与 e 光：相折射率、偏振与能流',cards:[['o 光','寻常光','相折射率 n_o 与方向无关，S∥K。'],['e 光','非常光','相折射率随方向变化，通常 S∦K。'],['光轴','不是传播轴','沿光轴传播时两本征折射率简并。']],rows:[['维度','o 光','e 光'],['相折射率','n_o 常量','n_e(θ) 随方向变'],['偏振 D','垂直主截面','位于主截面'],['波矢面','球面','旋转椭球面'],['能流方向','S∥K','S 与 K 有走离'],['易错','不是“任意偏振”','主值 n_e ≠ n_e(θ)']]}
};

const questions = [
  {c:'c2',l:'foundation',q:'均匀无损介质中，已知传播方向 K̂ 与电场 E，如何判断 H 的方向与幅度？',steps:['先确认采用右手坐标与时间约定。','用 H=η⁻¹K̂×E：方向由叉乘确定。','幅度满足 |H|=|E|/η。'],reason:'常见错误是写成 E×K̂，导致 H 反向。',check:'检查 E×H 是否沿传播方向。'},
  {c:'c2',l:'derivation',q:'为什么总体相位 e^{iφ} 不改变 Jones 矢量所表示的偏振态？',steps:['写两个分量同时乘 e^{iφ}。','偏振椭圆只依赖幅度比与相对相位 δ。','共同相位在消去时间时完全消失。'],reason:'把绝对相位与两个分量的相对相位混为一谈。',check:'计算 J 与 e^{iφ}J 的 Stokes 参数，应相同。'},
  {c:'c3',l:'foundation',q:'从低折射率介质射向高折射率介质时，是否可能发生全反射？说明判据。',steps:['由 Snell 定律 n₁sinθᵢ=n₂sinθₜ。','全反射要求 sinθₜ>1。','只有 n₁>n₂ 且 θᵢ>arcsin(n₂/n₁) 才可能。'],reason:'只记“入射角大”而忘记折射率方向。',check:'若 n₁<n₂，则 n₁/n₂<1，不会逼出无实数折射角。'},
  {c:'c3',l:'derivation',q:'推导功率透射率为什么不是简单的 |t|²。',steps:['时间平均法向能流为 ⟨S_n⟩∝(n/μ_r) |E|² cosθ。','透射与入射介质、角度不同。','非磁介质得到 T=[n₂cosθₜ/(n₁cosθᵢ)]|t|²。'],reason:'振幅系数只比较电场，功率还依赖波阻抗与投影面积。',check:'无损界面应满足 R+T=1。'},
  {c:'c3',l:'exam',q:'玻璃 n₁=1.5 到空气 n₂=1.0，求临界角并说明临界角以上透射侧的相位与振幅分别如何变化。',steps:['θ_c=arcsin(n₂/n₁)=arcsin(2/3)≈41.8°。','θ>θ_c 时切向波矢仍为实数。','法向波矢取使场衰减的虚根 −iκ。','沿界面有相位传播，离开界面指数衰减。'],reason:'把倏逝波误认为所有方向都不传播。',check:'确认选择的指数在进入空气深处时趋于零。'},
  {c:'c4',l:'foundation',q:'场幅按 e^{-z/δ} 衰减时，强度降到 1/e 的距离是多少？',steps:['强度正比场幅平方。','I∝e^{-2z/δ}。','令 2z/δ=1，得到 z=δ/2。'],reason:'混淆场幅趋肤深度与强度吸收长度。',check:'在 z=δ 时强度应为 e^{-2}。'},
  {c:'c4',l:'derivation',q:'从 J=σE 说明为何可把传导电流并入复介电常数。',steps:['在 e^{iωt} 约定下，位移电流为 iωεE。','总电流项 σE+iωεE=iω(ε−iσ/ω)E。','定义 ε̃=ε−iσ/ω。'],reason:'忽略时间约定会把虚部符号写反。',check:'被动介质必须给出随传播距离衰减的场。'},
  {c:'c5',l:'foundation',q:'为什么矩形空心金属波导中不存在 TE₀₀ 和 TEM 模？',steps:['TE₀₀ 会使横向本征值 K_c=0，纵向 H_z 为常量。','由横场恢复式得到全部横场为零，因此是平凡解。','TEM 需要截面上非平凡静电势差；单连通空心管只有一个导体，无法建立。'],reason:'仅凭名称判断“m=n=0 也许更低阶”。',check:'任何允许模式都必须同时满足边界条件且有非零场。'},
  {c:'c5',l:'exam',q:'矩形波导 a>b，如何设计只让 TE₁₀ 传播的频带？',steps:['先算主模截止 f_c10=v/(2a)。','再比较下一低截止：TE₂₀ 的 v/a 与 TE₀₁ 的 v/(2b)。','单模带满足 f_c10<f<min(f_c20,f_c01)。'],reason:'默认下一模一定是 TE₂₀，忽略长宽比可能改变排序。',check:'逐一比较低阶 (m,n) 的截止频率。'},
  {c:'c6',l:'foundation',q:'薄膜介质波导的传播常数 β 为什么必须位于 k₀n_clad 与 k₀n_core 之间？',steps:['芯层横向波数 p²=k₀²n_core²−β² 要为正，故 β<k₀n_core。','包层衰减常数 κ²=β²−k₀²n_clad² 要为正，故 β>k₀n_clad。','两者同时成立才有芯层振荡、包层束缚。'],reason:'只用全反射射线图像，没有检查严格场解的根。',check:'把 β 写为 k₀n_eff，应有 n_clad<n_eff<n_core。'},
  {c:'c6',l:'derivation',q:'解释弱导阶跃光纤 V<2.405 的单模含义。',steps:['V=k₀a√(n₁²−n₂²) 汇总芯径、波长和折射率差。','HE₁₁/LP₀₁ 无非零截止，总能存在。','下一组高阶模在 V=2.405 附近出现。','因此 0<V<2.405 只保留一个空间模式族。'],reason:'把“单空间模”误解为只有一个偏振态。',check:'LP₀₁ 仍有近似简并的两正交偏振。'},
  {c:'c7',l:'foundation',q:'在各向异性晶体中，哪些矢量一定与 K 垂直？E 也一定吗？',steps:['由 K·D=0 与 K·B=0，D、B（故 H）横向。','D=ε·E，张量一般会改变方向。','所以 E 不必与 K 垂直，可有纵向分量。'],reason:'直接搬用各向同性平面波的 E⊥K。',check:'若 ε 退化为标量，才恢复 D∥E 与 E⊥K。'},
  {c:'c7',l:'derivation',q:'为什么 e 光会产生走离，而 o 光通常不会？',steps:['相速度方向沿波矢面半径 K。','能流/群速度方向沿等频面的法线。','o 光波矢面为球面，法线与半径重合。','e 光波矢面为椭球面，法线通常不与半径重合。'],reason:'把走离角当作两束波的折射角差。',check:'沿光轴或特殊主轴方向，e 光走离可消失。'},
  {c:'c7',l:'exam',q:'给定单轴晶体主值 n_o、n_e 与波法线和光轴夹角 θ，写出 e 光方向折射率并说明 θ=0、90° 的极限。',steps:['使用 1/n_e²(θ)=cos²θ/n_o²+sin²θ/n_e²。','θ=0 得 n_e(0)=n_o，出现简并。','θ=90° 得 n_e(90°)=n_e 主值。'],reason:'常把正弦、余弦位置写反，导致光轴方向不简并。',check:'把 θ=0 代入，必须与 o 光折射率相等。'}
];

const defaultState={statuses:{},mistakes:[],draft:'',lastChapter:'c3',practiceDone:0};
let state=loadState();
let activeChapter=state.lastChapter||'c3';
let practiceSet=[];

function loadState(){try{return {...defaultState,...JSON.parse(localStorage.getItem('optical-em-state')||'{}')}}catch{return {...defaultState}}}
function saveState(){localStorage.setItem('optical-em-state',JSON.stringify(state));updateDashboard()}
function allTopics(){return chapters.flatMap(c=>c.topics.map(t=>({...t,chapter:c})))}
function esc(s=''){return s.replace(/[&<>'"]/g,m=>({'&':'&amp;','<':'&lt;','>':'&gt;',"'":'&#39;','"':'&quot;'}[m]))}
function toast(msg){const el=document.querySelector('#toast');el.textContent=msg;el.classList.add('show');clearTimeout(toast.t);toast.t=setTimeout(()=>el.classList.remove('show'),2200)}
function typeset(){if(window.MathJax?.typesetPromise) window.MathJax.typesetPromise().catch(()=>{})}

const viewTitles={overview:'今日总览',chapters:'章节学习',derive:'推导工作台',compare:'概念对比',practice:'分层练习',mistakes:'错题记录'};
function go(view){document.querySelectorAll('.view').forEach(v=>v.classList.toggle('active',v.id===`view-${view}`));document.querySelectorAll('.nav-item').forEach(b=>b.classList.toggle('active',b.dataset.view===view));document.querySelector('#viewTitle').textContent=viewTitles[view];document.querySelector('#sidebar').classList.remove('open');window.scrollTo({top:0,behavior:'smooth'});if(view==='mistakes')renderMistakes();if(view==='chapters')renderChapter();if(view==='practice'&&!practiceSet.length)generatePractice();}
document.querySelectorAll('[data-view],[data-go]').forEach(b=>b.addEventListener('click',()=>go(b.dataset.view||b.dataset.go)));
document.querySelector('#menuButton').onclick=()=>document.querySelector('#sidebar').classList.toggle('open');

function statusFor(topic){return state.statuses[topic.id]||'question'}
function chapterPercent(ch){const vals=ch.topics.map(t=>statusFor(t)==='mastered'?1:statusFor(t)==='partial'?.55:0);return Math.round(vals.reduce((a,b)=>a+b,0)/vals.length*100)}
function renderMini(){document.querySelector('#miniChapters').innerHTML=chapters.slice(1).map(c=>`<div class="mini-item" data-state="${chapterPercent(c)>75?'mastered':chapterPercent(c)>25?'partial':'question'}"><i></i><span>${c.no} ${c.short}</span></div>`).join('')}
function updateDashboard(){
  const topics=allTopics(), mastered=topics.filter(t=>statusFor(t)==='mastered').length, partial=topics.filter(t=>statusFor(t)==='partial').length;
  const score=Math.round((mastered+partial*.55)/topics.length*100);
  document.querySelector('#overallProgress').textContent=`${score}%`;document.querySelector('#learnedCount').textContent=mastered;document.querySelector('#topicCount').textContent=topics.length;
  document.querySelector('#mistakeCount').textContent=state.mistakes.length;document.querySelector('#mistakeBadge').textContent=state.mistakes.length;
  const weak=topics.find(t=>statusFor(t)==='question')||topics[0];document.querySelector('#todaySuggestion').textContent=weak.title;
  document.querySelector('#overviewChapterList').innerHTML=chapters.slice(1).map(c=>{const p=chapterPercent(c);return `<div class="progress-row"><span class="chapter-num">${c.no}</span><div><strong>${c.title}</strong><small>${c.topics.length} 个核心知识点</small></div><div class="bar"><i style="width:${p}%"></i></div><span>${p}%</span></div>`}).join('');
  const queue=topics.filter(t=>statusFor(t)!=='mastered').slice(0,3);document.querySelector('#reviewQueue').innerHTML=queue.map(t=>`<div class="review-item"><i></i><div><strong>${t.title}</strong><small>${t.chapter.no} · ${statusFor(t)==='partial'?'部分掌握':'仍有疑问'}</small></div></div>`).join('')||'<div class="review-item"><i style="background:#24a56a"></i><div><strong>全部核心点已掌握</strong><small>可以转入综合题复习</small></div></div>';
  renderMini();
}

function renderOverview(){
  document.querySelector('#todayDate').textContent=new Intl.DateTimeFormat('zh-CN',{month:'short',day:'numeric',weekday:'short'}).format(new Date());
  document.querySelector('#formulaStrip').innerHTML=[
    ['单界面','rₛ=(n₁cosθᵢ−n₂cosθₜ)/(n₁cosθᵢ+n₂cosθₜ)','先匹配切向波矢'],
    ['金属','δ=√(2/ωμσ)','场幅的趋肤深度'],
    ['金属波导','K_z²=K²−K_c²','截止由横向本征值决定'],
    ['单轴晶体','1/nₑ²(θ)=cos²θ/nₒ²+sin²θ/nₑ²','先核对 θ=0 的简并']
  ].map(x=>`<div class="formula-mini"><small>${x[0]}</small><div class="math">${x[1]}</div><p>${x[2]}</p></div>`).join('');
  updateDashboard();
}

function renderChapterRail(filter='all'){
  document.querySelector('#chapterRail').innerHTML=chapters.map(c=>`<button class="chapter-tab ${c.id===activeChapter?'active':''}" data-chapter="${c.id}"><b>${c.no}</b><span><strong>${c.short}</strong><small>${chapterPercent(c)}% · ${c.topics.length} 个知识点</small></span></button>`).join('');
  document.querySelectorAll('.chapter-tab').forEach(b=>b.onclick=()=>{activeChapter=b.dataset.chapter;state.lastChapter=activeChapter;saveState();renderChapter(filter)});
}
function renderChapter(filter=document.querySelector('.segmented button.active')?.dataset.filter||'all'){
  renderChapterRail(filter);const c=chapters.find(x=>x.id===activeChapter);let topics=c.topics;if(filter==='weak')topics=topics.filter(t=>statusFor(t)!=='mastered');
  document.querySelector('#chapterContent').innerHTML=`<section class="chapter-hero"><span class="section-kicker">${c.no} · ${chapterPercent(c)}% COMPLETE</span><h2>${c.title}</h2><p>${c.desc}</p><span class="source-tag">▧ ${c.source}</span></section>${topics.map(t=>`<article class="topic-card"><div class="topic-main"><div><h3>${t.title}</h3><p>${t.summary}</p></div><div class="status-buttons" data-topic="${t.id}"><button data-status="mastered" class="${statusFor(t)==='mastered'?'active':''}">已掌握</button><button data-status="partial" class="${statusFor(t)==='partial'?'active':''}">部分掌握</button><button data-status="question" class="${statusFor(t)==='question'?'active':''}">仍有疑问</button></div></div><div class="topic-details"><div class="formula-box"><small>公式锚点</small>${t.formula}</div><div class="detail-box"><strong>物理意义</strong><p>${t.meaning}</p></div><div class="detail-box"><strong>易错点</strong><ul>${t.pitfalls.map(p=>`<li>${p}</li>`).join('')}</ul></div><div class="detail-box"><strong>建议动作</strong><p><button class="text-link derive-topic" data-topic="${t.id}">送入推导工作台</button> · <button class="text-link practice-topic" data-chapter="${c.id}">练这一章</button></p></div></div></article>`).join('')||'<div class="empty-mistakes">这一章当前没有待巩固知识点。</div>'}`;
  document.querySelectorAll('.status-buttons button').forEach(b=>b.onclick=()=>{const id=b.parentElement.dataset.topic;state.statuses[id]=b.dataset.status;saveState();renderChapter(filter);toast('掌握状态已更新')});
  document.querySelectorAll('.derive-topic').forEach(b=>b.onclick=()=>{const t=allTopics().find(x=>x.id===b.dataset.topic);document.querySelector('#formulaInput').value=`${t.title}\n${t.formula}\n我的疑问：${t.pitfalls[0]}`;state.draft=document.querySelector('#formulaInput').value;saveState();go('derive')});
  document.querySelectorAll('.practice-topic').forEach(b=>b.onclick=()=>{document.querySelector('#practiceChapter').value=b.dataset.chapter;go('practice');generatePractice()});
}
document.querySelectorAll('.segmented button').forEach(b=>b.onclick=()=>{document.querySelectorAll('.segmented button').forEach(x=>x.classList.remove('active'));b.classList.add('active');renderChapter(b.dataset.filter)});

function renderComparison(key='polarization'){
  const d=comparisons[key];document.querySelector('#compareTableTitle').textContent=d.title;
  document.querySelector('#compareCards').innerHTML=d.cards.map(c=>`<article class="contrast-card"><span class="chip">${c[0]}</span><h3>${c[1]}</h3><p>${c[2]}</p></article>`).join('');
  const [head,...rows]=d.rows;document.querySelector('#compareTable').innerHTML=`<thead><tr>${head.map(h=>`<th>${h}</th>`).join('')}</tr></thead><tbody>${rows.map(r=>`<tr>${r.map(c=>`<td>${c}</td>`).join('')}</tr>`).join('')}</tbody>`;
}
document.querySelector('#compareSelect').onchange=e=>renderComparison(e.target.value);

const sample=`Fresnel p 偏振反射系数：\nr_p=(n₂cosθᵢ−n₁cosθₜ)/(n₂cosθᵢ+n₁cosθₜ)\n为什么 Brewster 角时 r_p=0？`;
document.querySelector('#formulaInput').value=state.draft||'';
document.querySelector('#formulaInput').addEventListener('input',e=>{state.draft=e.target.value;saveState();document.querySelector('#draftState').textContent='草稿已保存'});
document.querySelector('#loadSample').onclick=()=>{document.querySelector('#formulaInput').value=sample;state.draft=sample;saveState();toast('已载入示例')};
const uploadZone=document.querySelector('#uploadZone'),imageInput=document.querySelector('#imageInput');
uploadZone.onclick=()=>imageInput.click();['dragenter','dragover'].forEach(n=>uploadZone.addEventListener(n,e=>{e.preventDefault();uploadZone.classList.add('drag')}));['dragleave','drop'].forEach(n=>uploadZone.addEventListener(n,e=>{e.preventDefault();uploadZone.classList.remove('drag')}));uploadZone.addEventListener('drop',e=>previewImage(e.dataTransfer.files[0]));imageInput.onchange=e=>previewImage(e.target.files[0]);
function previewImage(file){if(!file||!file.type.startsWith('image/'))return toast('请选择图片文件');const reader=new FileReader();reader.onload=()=>{const img=document.querySelector('#imagePreview');img.src=reader.result;img.hidden=false;document.querySelector('#uploadPrompt').hidden=true;toast('图片已加入当前推导')};reader.readAsDataURL(file)}

function deriveTemplate(text,detail){
  const lower=text.toLowerCase();let topic='general';if(/fresnel|brewster|r_p|反射|折射/.test(lower))topic='fresnel';else if(/te10|截止|金属波导|k_c/.test(lower))topic='guide';else if(/晶体|走离|n_e|寻常|非常/.test(lower))topic='crystal';else if(/趋肤|复介电|σ|金属/.test(lower))topic='metal';else if(/光纤|薄膜波导|n_eff|2.405/.test(lower))topic='fiber';
  const templates={
    fresnel:{title:'界面 p 偏振：从边界条件到 Brewster 零反射',formula:'r_p=(n₂cosθᵢ−n₁cosθₜ)/(n₂cosθᵢ+n₁cosθₜ)',steps:[['先写前提','两侧为均匀、各向同性、无损、非磁介质；θ 都相对界面法线测量。','先固定坐标和 p 偏振基矢，避免反射波电场方向的符号错位。'],['相位匹配','界面任意位置、任意时刻都要满足边界条件，因此 ω 相同且 k₁sinθᵢ=k₂sinθₜ。','这一步直接给出 Snell 定律 n₁sinθᵢ=n₂sinθₜ。'],['应用切向场连续','联立 E 的切向分量与 H 的切向分量连续，消去透射振幅，得到 r_p。','分子衡量两侧 p 波等效导纳的失配。'],['令分子为零','n₂cosθᵢ=n₁cosθₜ；再与 Snell 定律联立。','相除得到 tanθ_B=n₂/n₁，同时 θ_B+θₜ=90°。'],['物理自检','在 θ_B，反射 p 波的振动方向与透射波传播方向平行，偶极辐射在轴向为零。','检查 r_p=0，但 r_s 一般不为零。']]},
    guide:{title:'波导截止：总波数怎样分配给横向驻波与轴向传播',formula:'K_z²=K²−K_c²',steps:[['确定模型','均匀填充的理想金属波导，传播轴取 z。','边界条件使横向场形成驻波。'],['分离变量','亥姆霍兹方程分成横向本征值 K_c² 与轴向常数 K_z²。','K_c 由截面尺寸和模式指标决定。'],['判断根','K>K_c 时 K_z 为实数；K<K_c 时 K_z 为虚数。','实根代表传播，虚根代表沿 z 倏逝。'],['联系频率','令 K=ω√με，截止条件 K=K_c。','得到 f_c=vK_c/(2π)。'],['物理自检','越接近截止，群速度越小、导波波长越大。','不要把相速度大于 v 解释为信息超速。']]},
    crystal:{title:'单轴晶体：为什么 e 光的能流会偏离波矢',formula:'1/n_e²(θ)=cos²θ/n_o²+sin²θ/n_e²',steps:[['识别方向','θ 是波法线 K 与光轴的夹角；主值 n_e 不等于方向折射率 n_e(θ)。','先画主截面：由 K 和光轴张成。'],['求本征值','把介电张量代入 Maxwell 代数方程，非平凡解要求行列式为零。','得到 o、e 两支相折射率。'],['读波矢面','o 支为球面，e 支为旋转椭球面。','半径方向是 K，等频面的法线给出群速度/能流方向。'],['解释走离','椭球面法线通常不经过中心，因此 e 光 S∦K。','o 光球面法线与半径重合，所以通常无走离。'],['极限自检','θ=0 时 n_e(θ)=n_o，两支简并。','若代入后不简并，说明正弦余弦位置写反。']]},
    metal:{title:'金属中的复参数：一条式子同时装下相位与衰减',formula:'ε̃=ε−iσ/ω， K̃=k₀(n−inκ)',steps:[['固定时间约定','采用 e^{iωt}；位移电流为 iωεE。','如果改用 e^{-iωt}，所有耗散虚部符号要同步改变。'],['合并电流','σE+iωεE=iω(ε−iσ/ω)E。','因此把传导电流吸收到 ε̃ 中。'],['开平方求波数','K̃²=ω²με̃，写为 K̃=k−iα_E。','实部控制相位，负虚部给出随 z 衰减。'],['区分幅度和强度','E∝e^{-α_E z}，而 I∝e^{-2α_E z}。','所以场幅衰减长度是强度 1/e 长度的两倍。'],['良导体极限','σ≫ωε 时 δ≈√(2/ωμσ)。','频率越高或电导率越大，趋肤越强。']]},
    fiber:{title:'介质波导束缚条件：芯层振荡、包层衰减',formula:'k₀n_clad<β<k₀n_core',steps:[['写三段场','芯层横向波数 p²=k₀²n_core²−β²；包层 κ²=β²−k₀²n_clad²。','束缚模要求 p、κ 都为实数。'],['得到不等式','p²>0 给 β<k₀n_core；κ²>0 给 β>k₀n_clad。','合并即有效折射率夹在两者之间。'],['施加边界','界面上 E_t、H_t 连续，消去振幅得到特征方程。','TE 与 TM 因介电常数权重不同而有不同方程。'],['离散求根','只有若干 β 同时满足相位与边界条件。','每一个根对应一个导模。'],['自检','β 趋近包层光线时场向外扩展；趋近芯层光线时芯内横向波数变小。','数值求根时必须保持反正切分支连续。']]},
    general:{title:'通用电磁推导路线',formula:esc(text.split('\n')[0]||'从已知公式开始'),steps:[['列清前提','写出介质是否均匀、各向同性、有损，以及采用的时间因子。','许多符号错误其实来自前提没有固定。'],['定义几何','标出传播方向、界面法线、入射面和坐标轴。','方向一旦固定，s/p、TE/TM 与正负号才有意义。'],['选择基本方程','体内传播用 Maxwell 旋度方程与本构；界面问题再加入边界条件。','先选定律，再做代数。'],['逐项变形','每一步只做一种操作：代入、消元、分离变量或取极限。','给每个新符号写单位和可取范围。'],['极限自检','检查量纲、无损极限、正入射/截止/主轴等特殊情形。','一个推导至少要过两种独立自检。']]}
  };
  const t=templates[topic];if(detail==='math')t.steps=t.steps.map(s=>[s[0],s[1],s[2]+' 严格模式：请同时核对每一步的量纲、复数相位和根的支路。']);return t;
}
function analyze(){const text=document.querySelector('#formulaInput').value.trim();if(!text&&!document.querySelector('#imagePreview').src)return toast('请先粘贴公式、问题或加入图片');const detail=document.querySelector('.step-tabs button.active').dataset.detail;const t=deriveTemplate(text,detail);document.querySelector('#deriveEmpty').hidden=true;const out=document.querySelector('#deriveResult');out.hidden=false;out.innerHTML=`<div class="derivation-summary"><small>识别出的推导主线</small><strong>${t.title}</strong><div class="math">${t.formula}</div></div>${t.steps.map((s,i)=>`<div class="derive-step"><span>${i+1}</span><div><h3>${s[0]}</h3><p>${s[1]}</p><div class="math">${s[2]}</div>${i===t.steps.length-1?'<div class="callout">把最后的“极限自检”真正算一遍；它通常能最快发现符号或方向错误。</div>':''}</div></div>`).join('')}`;typeset()}
document.querySelector('#analyzeButton').onclick=analyze;document.querySelectorAll('.step-tabs button').forEach(b=>b.onclick=()=>{document.querySelectorAll('.step-tabs button').forEach(x=>x.classList.remove('active'));b.classList.add('active');if(!document.querySelector('#deriveResult').hidden)analyze()});

function initPractice(){const sel=document.querySelector('#practiceChapter');sel.innerHTML=`<option value="all">全课程（按薄弱点）</option>${chapters.slice(1).map(c=>`<option value="${c.id}">${c.no} ${c.short}</option>`).join('')}`}
function generatePractice(){
  const c=document.querySelector('#practiceChapter').value||'all',l=document.querySelector('#practiceLevel').value,count=+document.querySelector('#practiceCount').value;
  let pool=questions.filter(q=>(c==='all'||q.c===c)&&(q.l===l));if(pool.length<count)pool=[...pool,...questions.filter(q=>(c==='all'||q.c===c)&&q.l!==l)];if(c==='all'){const weakChapters=chapters.filter(ch=>chapterPercent(ch)<70).map(ch=>ch.id);pool.sort((a,b)=>weakChapters.includes(b.c)-weakChapters.includes(a.c))}
  practiceSet=[...new Map(pool.map(q=>[q.q,q])).values()].slice(0,count);state.practiceDone=0;saveState();renderPractice();
}
function renderPractice(){document.querySelector('#questionList').innerHTML=practiceSet.map((q,i)=>{const ch=chapters.find(c=>c.id===q.c);return `<article class="question-card" data-index="${i}"><div class="question-meta"><span>${ch.no} · ${q.l==='foundation'?'基础辨析':q.l==='derivation'?'推导应用':'综合考试'}</span><small>题目 ${i+1}/${practiceSet.length}</small></div><h3>${q.q}</h3><textarea class="answer-area" placeholder="先写你的判断、依据和关键步骤……"></textarea><div class="question-actions"><button class="secondary show-solution">查看完整过程</button><button class="secondary add-mistake">加入错题</button><button class="primary mark-done">标记完成</button></div><div class="solution" hidden><h4>完整答题过程</h4><ol>${q.steps.map(s=>`<li>${s}</li>`).join('')}</ol><p><strong>自检：</strong>${q.check}</p><p class="mistake-reason"><strong>易错原因：</strong>${q.reason}</p></div></article>`}).join('')||'<div class="empty-mistakes">当前筛选暂无题目，请切换章节或难度。</div>';
  document.querySelectorAll('.show-solution').forEach(b=>b.onclick=()=>{const s=b.closest('.question-card').querySelector('.solution');s.hidden=!s.hidden;b.textContent=s.hidden?'查看完整过程':'收起过程'});
  document.querySelectorAll('.mark-done').forEach(b=>b.onclick=()=>{if(b.dataset.done)return;b.dataset.done='1';b.textContent='已完成';b.classList.remove('primary');b.classList.add('secondary');state.practiceDone++;saveState();updatePracticeRing()});
  document.querySelectorAll('.add-mistake').forEach(b=>b.onclick=()=>{const i=+b.closest('.question-card').dataset.index,q=practiceSet[i];if(!state.mistakes.some(m=>m.q===q.q)){state.mistakes.unshift({...q,date:new Date().toISOString(),note:b.closest('.question-card').querySelector('textarea').value||'尚未记录自己的答案'});saveState();toast('已加入错题记录')}else toast('这道题已在错题本中')});
  document.querySelector('#reviewChecklist').innerHTML=['是否先写适用前提与时间约定','是否画清法线、传播轴和偏振方向','是否区分振幅、功率与平均量','是否检查根的物理支路','是否用极限或量纲自检'].map(x=>`<li>${x}</li>`).join('');updatePracticeRing();
}
function updatePracticeRing(){const n=state.practiceDone||0,total=practiceSet.length||1;document.querySelector('#practiceDone').textContent=`${n}/${practiceSet.length}`;document.querySelector('.score-ring').style.setProperty('--score',`${Math.round(n/total*100)}%`)}
document.querySelector('#generatePractice').onclick=generatePractice;document.querySelector('#resetPractice').onclick=generatePractice;

function renderMistakes(){
  const ms=state.mistakes;const groups={};ms.forEach(m=>groups[m.c]=(groups[m.c]||0)+1);const top=Object.entries(groups).sort((a,b)=>b[1]-a[1])[0];
  document.querySelector('#mistakeSummary').innerHTML=`<div class="summary-card"><small>待巩固错题</small><strong>${ms.length}</strong></div><div class="summary-card"><small>最高频章节</small><strong>${top?chapters.find(c=>c.id===top[0]).short:'—'}</strong></div><div class="summary-card"><small>建议动作</small><strong>${ms.length?'先写判据':'保持练习'}</strong></div>`;
  document.querySelector('#mistakeList').innerHTML=ms.length?ms.map((m,i)=>`<article class="mistake-card"><header><h3>${m.q}</h3><time>${new Date(m.date).toLocaleDateString('zh-CN')}</time></header><p><strong>当时作答：</strong>${esc(m.note)}</p><p class="reason"><strong>易错原因：</strong>${m.reason}</p><div class="mistake-actions"><button class="secondary retry" data-index="${i}">再次练习</button><button class="text-link remove-mistake" data-index="${i}">已掌握并移除</button></div></article>`).join(''):'<div class="empty-mistakes"><h3>错题本还是空的</h3><p>在练习中点“加入错题”，这里会保留你的答案、易错原因和再次练习入口。</p></div>';
  document.querySelectorAll('.remove-mistake').forEach(b=>b.onclick=()=>{state.mistakes.splice(+b.dataset.index,1);saveState();renderMistakes();toast('已从错题本移除')});document.querySelectorAll('.retry').forEach(b=>b.onclick=()=>{practiceSet=[state.mistakes[+b.dataset.index]];state.practiceDone=0;go('practice');renderPractice()});
}
document.querySelector('#exportData').onclick=()=>{const blob=new Blob([JSON.stringify(state,null,2)],{type:'application/json'}),a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=`光学电磁理论-学习记录-${new Date().toISOString().slice(0,10)}.json`;a.click();URL.revokeObjectURL(a.href);toast('学习数据已导出')};

const modal=document.querySelector('#searchModal');document.querySelector('#searchButton').onclick=()=>{modal.hidden=false;document.querySelector('#searchInput').focus()};document.querySelector('#closeSearch').onclick=()=>modal.hidden=true;modal.addEventListener('click',e=>{if(e.target===modal)modal.hidden=true});document.querySelector('#searchInput').oninput=e=>{const q=e.target.value.trim().toLowerCase();const hits=q?allTopics().filter(t=>(t.title+t.summary+t.formula+t.meaning).toLowerCase().includes(q)):[];document.querySelector('#searchResults').innerHTML=hits.slice(0,8).map(t=>`<div class="search-hit"><button data-hit="${t.id}"><strong>${t.title}</strong><small>${t.chapter.no} · ${t.summary}</small></button></div>`).join('')||(q?'<div class="search-hit"><small>没有直接命中，试试“全反射”“截止”“走离”等关键词。</small></div>':'');document.querySelectorAll('[data-hit]').forEach(b=>b.onclick=()=>{activeChapter=allTopics().find(t=>t.id===b.dataset.hit).chapter.id;modal.hidden=true;go('chapters')})};

renderOverview();renderChapterRail();renderComparison();initPractice();renderMistakes();
