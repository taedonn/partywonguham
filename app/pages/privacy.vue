<template>
  <div class="w-full flex justify-center px-5 pt-4 lg:pt-8 pb-6 lg:pb-20 leading-normal break-keep text-black-3">
    <div class="w-full max-w-3xl">
      <PageTitle icon="lucide:shield-check" title="개인정보 처리방침"/>
      <div class="mt-9 lg:mt-10 text-base lg:text-[1.0625rem] leading-relaxed lg:leading-relaxed">
        <div class="mb-2 text-lg lg:text-xl font-bold">개요</div>
        <div>
          태돈('<NuxtLink href="/" class="underline underline-offset-2 lg:hover:text-red-f0">https://partywon.taedonn.com</NuxtLink>' 이하 '파티원구함')은 「개인정보 보호법」 제30조에 따라 정보 주체의 개인정보를 보호하고 이와 관련한 고충을 신속하고 원활하게 처리할 수 있도록 하기 위하여 다음과 같이 개인정보 처리방침을 수립·공개합니다. <br/>
          <br/>
          이 개인정보처리방침은 2026년 12월 31일부터 적용됩니다.
        </div>
      </div>
      <ul class="mt-6 p-4 lg:p-5 grid sm:grid-cols-2 lg:grid-cols-3 rounded-3xl text-sm font-medium bg-gray-f">
        <li v-for="{ id, name } in ARTICLES" :key="id">
          <a v-on:click.prevent="moveToArticle(id)" v-bind:href="`#${id}`" class="block px-3 py-2 rounded-xl duration-200 text-gray-6 lg:hover:text-red-f0 lg:hover:bg-surface">{{ name }}</a>
        </li>
      </ul>
      <h3 id="article1" class="scroll-mt-24 mt-9 lg:mt-10 text-base lg:text-lg font-bold"><span class="text-red-f0">제 1 조</span> (개인정보의 처리 목적)</h3>
      <pre class="whitespace-pre-wrap mt-3 text-sm lg:text-[0.9375rem] leading-relaxed lg:leading-relaxed text-gray-6">
파티원구함은 다음의 목적을 위하여 개인정보를 처리합니다. 처리하고 있는 개인정보는 다음의 목적 이외의 용도로는 이용되지 않으며 이용 목적이 변경되는 경우에는 「개인정보 보호법」 제18조에 따라 별도의 동의를 받는 등 필요한 조치를 이행할 예정입니다.

1. 알림 서비스 수신자 식별
알림 서비스 수신 동의한 정보 주체에 대한 알림 서비스 제공 목적으로 개인정보를 처리합니다.

2. 약속 참여자 구분
약속에 참여한 사람을 구분하고, 약속 링크를 가진 사람들에게 참여자별로 가능한 시간을 보여주기 위한 목적으로 개인정보를 처리합니다.

3. 문의 처리 및 회신
문의 내용을 확인하고 처리 결과를 회신하기 위한 목적으로 개인정보를 처리합니다.</pre>
      <h3 id="article2" class="scroll-mt-24 mt-9 lg:mt-10 text-base lg:text-lg font-bold"><span class="text-red-f0">제 2 조</span> (개인정보의 처리 및 보유 기간)</h3>
      <pre class="whitespace-pre-wrap mt-3 text-sm lg:text-[0.9375rem] leading-relaxed lg:leading-relaxed text-gray-6">
① 파티원구함은 법령에 따른 개인정보 보유·이용기간 또는 정보주체로부터 개인정보를 수집 시에 동의받은 개인정보 보유·이용기간 내에서 개인정보를 처리·보유합니다.

② 각각의 개인정보 처리 및 보유 기간은 다음과 같습니다.

1. 알림 서비스 수신자 식별
알림 서비스 수신 동의한 정보 주체에 대한 알림 서비스 제공 목적으로 개인정보를 처리합니다.
보유근거 : 알림 서비스 수신자 식별
보유기간 : 6개월

2. 약속 참여자 구분
약속에 참여한 사람을 구분하고, 약속 링크를 가진 사람들에게 참여자별로 가능한 시간을 보여주기 위한 목적으로 개인정보를 처리합니다.
보유근거 : 약속 참여자 구분
보유기간 : 약속의 마지막 날짜로부터 30일 (참여를 취소하면 바로 삭제)

3. 문의 처리 및 회신
문의 내용을 확인하고 처리 결과를 회신하기 위한 목적으로 개인정보를 처리합니다.
보유근거 : 문의 처리 및 회신
보유기간 : 6개월</pre>
      <h3 id="article3" class="scroll-mt-24 mt-9 lg:mt-10 text-base lg:text-lg font-bold"><span class="text-red-f0">제 3 조</span> (처리하는 개인정보의 항목)</h3>
      <pre class="whitespace-pre-wrap mt-3 text-sm lg:text-[0.9375rem] leading-relaxed lg:leading-relaxed text-gray-6">
① 파티원구함은 다음의 개인정보 항목을 처리하고 있습니다.

1. 알림 서비스 수신자 식별
필수항목 : 이메일

2. 약속 참여자 구분
필수항목 : 이름 (별명 사용 가능), 참여 가능한 시간

3. 문의 처리 및 회신
필수항목 : 이메일</pre>
      <h3 id="article4" class="scroll-mt-24 mt-9 lg:mt-10 text-base lg:text-lg font-bold"><span class="text-red-f0">제 4 조</span> (개인정보의 제3자 제공에 관한 사항)</h3>
      <pre class="whitespace-pre-wrap mt-3 text-sm lg:text-[0.9375rem] leading-relaxed lg:leading-relaxed text-gray-6">
① 파티원구함은 개인정보를 제1조(개인정보의 처리 목적)에서 명시한 범위 내에서만 처리하며, 정보주체의 동의, 법률의 특별한 규정 등 「개인정보 보호법」 제17조 및 제18조에 해당하는 경우에만 개인정보를 제3자에게 제공합니다.

② 파티원구함은 다음과 같이 개인정보를 제3자에게 제공하고 있습니다.

1. 이태호
개인정보를 제공받는 자 : 이태호
제공받는 자의 개인정보 이용목적 : 알림 서비스 수신자 식별
제공받는 자의 보유.이용기간: 6개월

2. 홍수지
개인정보를 제공받는 자 : 홍수지
제공받는 자의 개인정보 이용목적 : 알림 서비스 수신자 식별
제공받는 자의 보유.이용기간: 6개월

3. 이한주
개인정보를 제공받는 자 : 이한주
제공받는 자의 개인정보 이용목적 : 알림 서비스 수신자 식별
제공받는 자의 보유.이용기간: 6개월</pre>
      <h3 id="article5" class="scroll-mt-24 mt-9 lg:mt-10 text-base lg:text-lg font-bold"><span class="text-red-f0">제 5 조</span> (개인정보처리의 위탁에 관한 사항)</h3>
      <pre class="whitespace-pre-wrap mt-3 text-sm lg:text-[0.9375rem] leading-relaxed lg:leading-relaxed text-gray-6">
① 파티원구함은 원활한 개인정보 업무처리를 위하여 다음과 같이 개인정보 처리업무를 위탁하고 있습니다.

1. 파티원구함
위탁받는 자 (수탁자) : 이태호
위탁하는 업무의 내용 : 알림 서비스 수신자 식별
위탁기간 : 6개월

2. 파티원구함
위탁받는 자 (수탁자) : 홍수지
위탁하는 업무의 내용 : 알림 서비스 수신자 식별
위탁기간 : 6개월

3. 파티원구함
위탁받는 자 (수탁자) : 이한주
위탁하는 업무의 내용 : 알림 서비스 수신자 식별
위탁기간 : 6개월

② 파티원구함은 위탁계약 체결시 「개인정보 보호법」 제26조에 따라 위탁업무 수행목적 외 개인정보 처리금지, 기술적․관리적 보호조치, 재위탁 제한, 수탁자에 대한 관리․감독, 손해배상 등 책임에 관한 사항을 계약서 등 문서에 명시하고, 수탁자가 개인정보를 안전하게 처리하는지를 감독하고 있습니다.

③ 위탁업무의 내용이나 수탁자가 변경될 경우에는 지체없이 본 개인정보 처리방침을 통하여 공개하도록 하겠습니다.</pre>
      <h3 id="article6" class="scroll-mt-24 mt-9 lg:mt-10 text-base lg:text-lg font-bold"><span class="text-red-f0">제 6 조</span> (개인정보의 파기 절차 및 파기 방법)</h3>
      <pre class="whitespace-pre-wrap mt-3 text-sm lg:text-[0.9375rem] leading-relaxed lg:leading-relaxed text-gray-6">
① 파티원구함은 개인정보 보유기간의 경과, 처리목적 달성 등 개인정보가 불필요하게 되었을 때에는 지체없이 해당 개인정보를 파기합니다.

② 정보주체로부터 동의받은 개인정보 보유기간이 경과하거나 처리목적이 달성되었음에도 불구하고 다른 법령에 따라 개인정보를 계속 보존하여야 하는 경우에는, 해당 개인정보를 별도의 데이터베이스(DB)로 옮기거나 보관장소를 달리하여 보존합니다.
1. 법령 근거 : 알림 서비스 수신자 식별
2. 보존하는 개인정보 항목 : 이메일

③ 개인정보 파기의 절차 및 방법은 다음과 같습니다.
1. 파기 절차
파티원구함은 파기 사유가 발생한 개인정보를 선정하고, 파티원구함의 개인정보 보호책임자의 승인을 받아 개인정보를 파기합니다.

2. 파기 방법
전자적 파일 형태의 정보는 기록을 재생할 수 없는 기술적 방법을 사용합니다.</pre>
      <h3 id="article7" class="scroll-mt-24 mt-9 lg:mt-10 text-base lg:text-lg font-bold"><span class="text-red-f0">제 7 조</span> (정보주체와 법정대리인의 권리·의무 및 그 행사방법에 관한 사항)</h3>
      <pre class="whitespace-pre-wrap mt-3 text-sm lg:text-[0.9375rem] leading-relaxed lg:leading-relaxed text-gray-6">
① 정보주체는 파티원구함에 대해 언제든지 개인정보 열람·정정·삭제·처리정지 요구 등의 권리를 행사할 수 있습니다.

② 제1항에 따른 권리 행사는 파티원구함에 대해 「개인정보 보호법」 시행령 제41조 제1항에 따라 서면, 전자우편, 모사전송(FAX) 등을 통하여 하실 수 있으며 파티원구함은 이에 대해 지체 없이 조치하겠습니다.

③ 제1항에 따른 권리 행사는 정보주체의 법정대리인이나 위임을 받은 자 등 대리인을 통하여 하실 수 있습니다. 이 경우 “개인정보 처리 방법에 관한 고시(제2020-7호)” 별지 제11호 서식에 따른 위임장을 제출하셔야 합니다.

④ 개인정보 열람 및 처리정지 요구는 「개인정보 보호법」 제35조 제4항, 제37조 제2항에 의하여 정보주체의 권리가 제한 될 수 있습니다.

⑤ 개인정보의 정정 및 삭제 요구는 다른 법령에서 그 개인정보가 수집 대상으로 명시되어 있는 경우에는 그 삭제를 요구할 수 없습니다.

⑥ 파티원구함은 정보주체 권리에 따른 열람의 요구, 정정·삭제의 요구, 처리정지의 요구 시 열람 등 요구를 한 자가 본인이거나 정당한 대리인인지를 확인합니다.</pre>
      <h3 id="article8" class="scroll-mt-24 mt-9 lg:mt-10 text-base lg:text-lg font-bold"><span class="text-red-f0">제 8 조</span> (개인정보의 안전성 확보조치에 관한 사항)</h3>
      <pre class="whitespace-pre-wrap mt-3 text-sm lg:text-[0.9375rem] leading-relaxed lg:leading-relaxed text-gray-6">
파티원구함은 개인정보의 안전성 확보를 위해 다음과 같은 조치를 취하고 있습니다.

1. 개인정보 취급 직원의 최소화 및 교육
개인정보를 취급하는 직원을 지정하고 담당자에 한정시켜 최소화 하여 개인정보를 관리하는 대책을 시행하고 있습니다.

2. 개인정보에 대한 접근 제한
개인정보를 처리하는 데이터베이스 시스템에 대한 접근권한의 부여, 변경, 말소를 통하여 개인정보에 대한 접근통제를 위하여 필요한 조치를 하고 있으며 침입 차단 시스템을 이용하여 외부로부터의 무단 접근을 통제하고 있습니다.

3. 접속기록의 보관 및 위변조 방지
개인 정보 처리 시스템에 접속한 기록을 최소 1년 이상 보관, 관리하고 있으며, 다만, 5만명 이상의 정보주체에 관하여 개인정보를 추가하거나, 고유식별정보 또는 민감정보를 처리하는 경우에는 2년 이상 보관, 관리하고 있습니다.
또한, 접속기록이 위변조 및 도난, 분실되지 않도록 보안기능을 사용하고 있습니다.

4. 해킹 등에 대비한 기술적 대책
파티원구함은 해킹이나 컴퓨터 바이러스 등에 의한 개인정보 유출 및 훼손을 막기 위하여 보안 프로그램을 설치하고 주기적인 갱신·점검을 하며 외부로부터 접근이 통제된 구역에 시스템을 설치하고 기술적/물리적으로 감시 및 차단하고 있습니다.</pre>
      <h3 id="article9" class="scroll-mt-24 mt-9 lg:mt-10 text-base lg:text-lg font-bold"><span class="text-red-f0">제 9 조</span> (쿠키의 설치·운영 및 거부에 관한 사항)</h3>
      <pre class="whitespace-pre-wrap mt-3 text-sm lg:text-[0.9375rem] leading-relaxed lg:leading-relaxed text-gray-6">
① 파티원구함은 서비스 제공을 위하여 이용자의 브라우저에 다음의 쿠키를 저장합니다. 이 쿠키에는 이름, 이메일, 선택한 시간이 담기지 않습니다.

1. 참여 내용 수정용 쿠키
목적 : 약속에 참여한 브라우저에서만 참여 내용을 수정하거나 취소할 수 있도록 확인
내용 : 약속마다 새로 만드는 무작위 값
보유 기간 : 약속의 마지막 날짜로부터 31일 (참여를 취소하면 바로 삭제)

2. 화면 설정 쿠키
목적 : 라이트 모드와 다크 모드 설정 유지
내용 : 선택한 화면 모드
보유 기간 : 1년

② 파티원구함은 방문 통계와 광고 제공을 위하여 구글(Google LLC)의 서비스를 이용하며, 이 과정에서 구글의 쿠키가 저장될 수 있습니다.

1. 구글 애널리틱스 (Google Analytics)
목적 : 방문자 수와 이용 현황 통계 확인
쿠키 이름 : _ga, _ga_로 시작하는 쿠키
보유 기간 : 최대 2년

2. 구글 애드센스 (Google AdSense)
목적 : 광고 제공 및 광고 효과 측정
보유 기간 : 구글의 정책에 따름 (<NuxtLink href="https://policies.google.com/technologies/cookies?hl=ko" target="_blank" class="underline underline-offset-2 lg:hover:text-red-f0">구글의 쿠키 사용 안내</NuxtLink>)

③ 이용자는 브라우저 설정에서 쿠키 저장을 거부하거나 저장된 쿠키를 삭제할 수 있습니다. 이 경우에도 약속에 참여할 수 있으나, 참여한 내용을 수정하거나 취소할 수 없습니다.</pre>
      <h3 id="article10" class="scroll-mt-24 mt-9 lg:mt-10 text-base lg:text-lg font-bold"><span class="text-red-f0">제 10 조</span> (행태정보의 수집·이용·제공 및 거부 등에 관한 사항)</h3>
      <pre class="whitespace-pre-wrap mt-3 text-sm lg:text-[0.9375rem] leading-relaxed lg:leading-relaxed text-gray-6">
① 파티원구함은 이용 현황 통계와 온라인 맞춤형 광고 제공을 위하여, 다음과 같이 구글이 이용자의 행태정보를 수집·이용하도록 허용하고 있습니다.

1. 수집하는 자 : 구글(Google LLC)
2. 수집하는 항목 : 방문한 페이지, 방문 일시, 브라우저와 기기 정보, 쿠키 식별자, IP 주소 등
3. 수집 방법 : 이용자가 사이트를 방문할 때 구글 애널리틱스와 구글 애드센스를 통해 자동 수집
4. 수집 목적 : 이용 현황 통계 분석, 맞춤형 광고 제공

② 구글을 포함한 제3자 광고 사업자는 쿠키를 사용하여 이용자가 파티원구함이나 다른 사이트를 방문한 기록을 바탕으로 광고를 제공할 수 있습니다.

③ 이용자는 다음의 방법으로 행태정보 수집과 맞춤형 광고를 거부할 수 있습니다.

1. 구글 맞춤형 광고 끄기 : <NuxtLink href="https://www.google.com/settings/ads" target="_blank" class="underline underline-offset-2 lg:hover:text-red-f0">구글 광고 설정</NuxtLink>
2. 다른 광고 사업자의 맞춤형 광고 끄기 : <NuxtLink href="https://www.aboutads.info/choices/" target="_blank" class="underline underline-offset-2 lg:hover:text-red-f0">www.aboutads.info/choices</NuxtLink>
3. 구글 애널리틱스 수집 거부 : <NuxtLink href="https://tools.google.com/dlpage/gaoptout?hl=ko" target="_blank" class="underline underline-offset-2 lg:hover:text-red-f0">구글 애널리틱스 차단 프로그램</NuxtLink>
4. 브라우저 설정에서 쿠키 저장 거부 또는 삭제

④ 구글이 정보를 이용하는 방법은 <NuxtLink href="https://policies.google.com/technologies/partner-sites?hl=ko" target="_blank" class="underline underline-offset-2 lg:hover:text-red-f0">구글의 파트너 사이트 정보 이용 안내</NuxtLink>에서 확인할 수 있습니다.</pre>
      <h3 id="article11" class="scroll-mt-24 mt-9 lg:mt-10 text-base lg:text-lg font-bold"><span class="text-red-f0">제 11 조</span> (개인정보 보호책임자에 관한 사항)</h3>
      <pre class="whitespace-pre-wrap mt-3 text-sm lg:text-[0.9375rem] leading-relaxed lg:leading-relaxed text-gray-6">
① 파티원구함은 개인정보 처리에 관한 업무를 총괄해서 책임지고, 개인정보 처리와 관련한 정보주체의 불만처리 및 피해구제 등을 위하여 아래와 같이 개인정보 보호책임자를 지정하고 있습니다.

▶ 개인정보 보호책임자
성명 : 이태호
직급 : 개발자
연락처 : taedonn@taedonn.com
※ 개인정보 보호 담당 부서로 연결됩니다.

▶ 개인정보 보호 담당 부서
담당자 : 이태호
연락처 : taedonn@taedonn.com
② 정보주체께서는 파티원구함의 서비스(또는 사업)을 이용하시면서 발생한 모든 개인정보 보호 관련 문의, 불만처리, 피해구제 등에 관한 사항을 개인정보 보호책임자 및 담당부서로 문의하실 수 있습니다. 파티원구함은 정보주체의 문의에 대해 지체 없이 답변 및 처리해드릴 것입니다.</pre>
      <h3 id="article12" class="scroll-mt-24 mt-9 lg:mt-10 text-base lg:text-lg font-bold"><span class="text-red-f0">제 12 조</span> (개인정보의 열람청구를 접수·처리하는 부서)</h3>
      <pre class="whitespace-pre-wrap mt-3 text-sm lg:text-[0.9375rem] leading-relaxed lg:leading-relaxed text-gray-6">
정보주체는 ｢개인정보 보호법｣ 제35조에 따른 개인정보의 열람 청구를 아래의 부서에 할 수 있습니다.
파티원구함은 정보 주체의 개인정보 열람 청구가 신속하게 처리되도록 노력하겠습니다.

▶ 개인정보 열람청구 접수·처리 부서
부서명 : 개발팀
담당자 : 이태호
연락처 : taedonn@taedonn.com</pre>
      <h3 id="article13" class="scroll-mt-24 mt-9 lg:mt-10 text-base lg:text-lg font-bold"><span class="text-red-f0">제 13 조</span> (정보주체의 권익침해에 대한 구제방법)</h3>
      <pre class="whitespace-pre-wrap mt-3 text-sm lg:text-[0.9375rem] leading-relaxed lg:leading-relaxed text-gray-6">
정보주체는 개인정보침해로 인한 구제를 받기 위하여 개인정보분쟁조정위원회, 한국인터넷진흥원 개인정보침해신고센터 등에 분쟁해결이나 상담 등을 신청할 수 있습니다. 이 밖에 기타 개인정보침해의 신고, 상담에 대하여는 아래의 기관에 문의하시기 바랍니다.

1. 개인정보분쟁조정위원회 : (국번없이) 1833-6972 (<NuxtLink href="https://www.kopico.go.kr" target="_blank" class="underline underline-offset-2 lg:hover:text-red-f0">www.kopico.go.kr</NuxtLink>)
2. 개인정보침해신고센터 : (국번없이) 118 (<NuxtLink href="https://privacy.kisa.or.kr" target="_blank" class="underline underline-offset-2 lg:hover:text-red-f0">privacy.kisa.or.kr</NuxtLink>)
3. 대검찰청 : (국번없이) 1301 (<NuxtLink href="https://www.spo.go.kr" target="_blank" class="underline underline-offset-2 lg:hover:text-red-f0">www.spo.go.kr</NuxtLink>)
4. 경찰청 : (국번없이) 182 (<NuxtLink href="https://ecrm.cyber.go.kr" target="_blank" class="underline underline-offset-2 lg:hover:text-red-f0">ecrm.cyber.go.kr</NuxtLink>)

「개인정보보호법」제35조(개인정보의 열람), 제36조(개인정보의 정정·삭제), 제37조(개인정보의 처리정지 등)의 규정에 의한 요구에 대 하여 공공기관의 장이 행한 처분 또는 부작위로 인하여 권리 또는 이익의 침해를 받은 자는 행정심판법이 정하는 바에 따라 행정심판을 청구할 수 있습니다.

※ 행정심판에 대해 자세한 사항은 중앙행정심판위원회(<NuxtLink href="https://www.simpan.go.kr" target="_blank" class="underline underline-offset-2 lg:hover:text-red-f0">www.simpan.go.kr</NuxtLink>) 홈페이지를 참고하시기 바랍니다.</pre>
    </div>
  </div>
</template>

<script setup lang="ts">
  useSeoMeta({
    title: "개인정보 처리방침 - 파티원구함",
    ogTitle: "개인정보 처리방침 - 파티원구함",
  });

  const ARTICLES = [
    { id: "article1", name: "제 1 조 (목적)" },
    { id: "article2", name: "제 2 조 (처리 및 보유 기간)" },
    { id: "article3", name: "제 3 조 (처리하는 항목)" },
    { id: "article4", name: "제 4 조 (제3자 제공)" },
    { id: "article5", name: "제 5 조 (위탁)" },
    { id: "article6", name: "제 6 조 (파기)" },
    { id: "article7", name: "제 7 조 (권리·의무)" },
    { id: "article8", name: "제 8 조 (안전성 확보)" },
    { id: "article9", name: "제 9 조 (쿠키)" },
    { id: "article10", name: "제 10 조 (행태정보)" },
    { id: "article11", name: "제 11 조 (개인 정보 보호책임자)" },
    { id: "article12", name: "제 12 조 (접수·처리하는 부서)" },
    { id: "article13", name: "제 13 조 (권익 침해)" },
  ];

  const moveToArticle = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    window.history.pushState(window.history.state, "", `/privacy#${id}`);
  }
</script>
