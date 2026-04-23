# Day1

This project was generated using [Angular CLI](https://github.com/angular/angular-cli) version 21.2.6.

## Development server

To start a local development server, run:

```bash
ng serve
```

Once the server is running, open your browser and navigate to `http://localhost:4200/`. The application will automatically reload whenever you modify any of the source files.

## Code scaffolding

Angular CLI includes powerful code scaffolding tools. To generate a new component, run:

```bash
ng generate component component-name
```

For a complete list of available schematics (such as `components`, `directives`, or `pipes`), run:

```bash
ng generate --help
```

## Building

To build the project run:

```bash
ng build
```

This will compile your project and store the build artifacts in the `dist/` directory. By default, the production build optimizes your application for performance and speed.

## Running unit tests

To execute unit tests with the [Vitest](https://vitest.dev/) test runner, use the following command:

```bash
ng test
```

## Running end-to-end tests

For end-to-end (e2e) testing, run:

```bash
ng e2e
```

Angular CLI does not come with an end-to-end testing framework by default. You can choose one that suits your needs.

## Additional Resources

For more information on using the Angular CLI, including detailed command references, visit the [Angular CLI Overview and Command Reference](https://angular.dev/tools/cli) page.

## Những cái học
## DAY 1:

1 Cách cài : cài node cài npm install -g @angular/cli@latest 
- Kiểm tra bằng ng version
- cài xong thì khởi tạo ng new project
- Vào cd project -> ng serve --open
- Angular CLI (Command Line Interface): là trợ lí giao tiếp với angular thông qua dòng lệnh
2 Hiểu cấu trúc Angular
- Thay mới rồi nên ko cần NGmodules nũa
- Thg theo như này : index.html -> main.ts -> app.ts

- Cách nó chạy : 
+ đọc index.html -> thấy cái app-root lúc đầu chả có mọe j nên coi nó rỗng đi ok
+ thg angular đc chạy tiếp lúc này nó sẽ chạy cái bootstrapApplication có app hay đơn giản bật thg component app lên 
+ chạy vào cái app.ts để kiểm tra và nhớ thg app này là component cha 
+ muốn dùng component phải improt

+ sau đó nó bắt đầu kiểm tra cái metadata (bản hướng dẫn sử dụng) : 
/selector:định nghĩa cái thẻ html dễ hiểu thì tạo mới
/import: đơn giản thì thêm cái component vào thg cha 
/templateUrl: chỉ đg đến file để đọc cái file và render ra
/styleUrls: chỉ đg đến file scss
- Tạo mới 1 component: ng generate component tên 
ng g c progress-bar

## DAY 2: Data Binding: Làm ở content nhé
1 Khái niệm : Đơn giản thì lấy dữ liệu để gán hoặc đổ dữ liệu từ file ts sang file giao diện html
2 Các loại chính
- Từ TS sang Html 
+ Nội suy dữ liệu Interpolation {{Hello}}-> hiển thị text hoặc thuộc tính [propety] = "value"-> gán thuộc tính : TS => HTMl
/Lưu ý ko thể gán bên trong đâu cũng ko thể viết ++ -- {{name ="heloo"}} -> sai, {{age++}} -> sai và 1 vài từ khóa như new, typeof,.. cũng bị lỗi
/À nhưng nó cũng gọi đc hàm tính toán {{Hello()}} {{1+1}} {{a > 0 ? b: c}}
/Thg khi bạn vừa tạo mấy biến hàm rồi thay đổi gì thì là state đấy và bạn ko bị phụ thuộc vào dom trc phải gọi hẳn r kéo thay đổi giờ chỉ cần thay đổi cái biến thôi
+ Event : (event) = "function()" chính là khi m làm j đó ở file html nó sẽ chạy về lại file ts để thực hiện : HTML => TS
+ Two way binding : 2 chiều TS <=> HTMl : Hiện tại có 3 loại [(...)] kết hợp giữa [] ()
/Loại cũ: ngModel Cần thêm formmodel ở ts 
/[(ngModel)] : [ngModel] ="value" - từ ts -> html hay đơn giản lấy cái dữ liệu biến value ra cho t nếu bạn gõ gì thì thg biến value cũng v
             : (ngModel) = "value = $event" -từ html -> ts hay đơn giản là bạn tương tác event gì thì nó truyền lại cho biến

## DAY 3: Directive @if else và @for: Làm ở header nhé
- Directive: để dk 
- @if và @for đều thuộc :STRUCTURE (cấu trúc)- vì nó làm thay đổi cấu trúc

## DAY 4: ATTRIBUTE DIRECTIVE COMPONENT INTERACTION: Làm ở Hello nhé
- attribute khác với structure ở chỗ nó thay đổi các thuộc tính , class hay hành vi của dom
- class binding: 2 cái khác nhau ở chỗ thg class binding thay thế toàn bộ cái attribute còn thg ngClass có thể thêm xóa nhưng ko thay đổi các class bt 
+ [class] = "classExrp" cái classExrp có 3 loại: string => "'a ks'" Chuỗi ngăn cách nhau bởi khoảng trắng
//array string : <button [class]="[
    'btn', 
    isPrimary ? 'btn-primary' : 'btn-secondary', 
    isSmall ? 'btn-sm' : 'btn-lg' ]  => mảng chứa các chuỗi
// obj có value bool
cả 2 cách đều ko bị ghi đè
VD: <div class="base" [class]="{'active': isActive, 'disabled': !isActive}">Nội dung</div>
<!-- Kết quả: <div class="base active disabled">Nội dung</div> (giữ "base" và thêm "active disabled") -->
+ ngClass
VD: <div class="base" [ngClass]="{'active': isActive, 'disabled': !isActive}">Nội dung</div>
<!-- Kết quả: <div class="base active disabled">Nội dung</div> (giữ "base" và thêm "active disabled") -->
- style binding: 2 kiểu dùng
// bind 1 thuộc tính : phải nhớ luôn có dấu "" bên trong nó là strinh thì dùng ''
VD: <div class="base" [style.color] ="'red'" [style.width.px] = 10>Nội dung</div> hoặc
// dùng nhiều ở file ts tạo 1 object rồi ở file html lấy dữ liệu đổ vào
VD: TS : multiStyle = {......}
HTML: [style]= "multiStyle"

## DAY 5: COMPONENT INTERACTION: Làm ở progress-bar
- Decorator là gì ? 
// Nó chính là cái @Component đó còn metadata là các cái trong decorator hay là cái này {}
// Là cái gắn thêm thông tin chức năng lên cho class, biêns và method
// dùng @componet -> biến class thành copmonent
// @input name : biến cho phép nhận data từ thằng cha

- @INPUT DECORATOR: truyền dữ liệu từ thg cha xuống cho thg con
+ vì sao cần có input vì ko thì nó sẽ như kiểu thg con đóng cửa ko cho vào khi có input ms mở cái cửa
+ @Input() userName: string = '' - giải thích thì đầu tiên là tên, tiếp theo là kiểu để thg cha ko truyền bậy, cái cuối là mặc định nếu thg cha ko truyền
+ Có thể truyền cả mảng , obj và hàm nữa nhé tuy nhiên hàm rất ít dùng mà nên chơi @Output
+ Thg người ta truyền mấy dữ liệu nguyên thủy như string , number, bool 
+ Obj thì phải cẩn thận vì tham chiếu mà nếu nhỡ sửa thg con thì thg cha cũng ăn theo :))) nên làm cái chỉ đọc muốn sửa vào thg cha

- @OUTPUT DECORATOR: gửi yêu cầu từ thg con lên cha
+ Stynax: //  @Output() sendata = new EventEmitter<number>() hoặc
          // sendata = output<number>()
+ Đầu tiên thì thg con phải dùng @Output để khai báo sự kiện
+ Tạo cái EventEmitter để định nghĩa 
+ Cái emit nơi bạn thao tác gửi: có thể gửi nhiều obj, array 
+ Thg cha sẽ lắng nghe sự kiện từ thg con bằng event ()
+ @output: con phát, (event)-cha nghe, $event-dữ liệu con gửi

- Lưu ý quan trong
+ {{data | json}} |:hỗ trợ chuyển 

## DAY6: SIGNAL-COMPUTED-EFFECT: Làm ở signal-co-eff

1) signal: Biến tự cập nhật lại UI: 3 thao tác chính
- Tạo : count = signal(0)
- Lấy giá trị: phải có () count()
- Thay đổi giá trị :casch1: set- count.set(19), cách 2 : update
-> Ns chung thì nếu biến thg bạn đổi j thì thg angular ko bt nó sẽ kiểm tra lại còn thg signal sửa đâu cập nhật lại đó

2) Computed: nếu lấy singal là dữ liệu gốc thì computed là dữ liệu đc tính từ đó
- Chỉ dùng khi có dữ liệu phụ thuộc signal và dữ liệu đó để tính toán
- Ko thể set lại cái computed và chỉ dùng dể tính toán ko có mấy cái như console.log, nó return value
- signal thay đổi j biến từ computed nó thay đổi theo

3) Effect: chạy 1 đoạn code khi signal thay đổi
- Ko return dùng để làm hành động tạo side effect
- Side effect là gì ? Là :
+ console.log
+ gọi API
+ lưu localStorage
+ thao tác DOM
- Ko đc dùng để update hoặc tính toán
- Thg đặt trong constructor hay đặt chỗ nào có context: context là kiểu môi trường ấy

## DAY7: Template variable + ViewChild: Làm ở template-view
1) Template variable
- Là biến, chỉ tồn tại trong html , js cút và tham chiếu tới dom, component,directive
- Ko tự động sync ,(tự đọng sync là khi cái j ở ts hay html thay đổi thì cái kia thay đổi theo)
- Giả sử bạn có input bạn nhập từ thg ts ko bt bạn nhập cho đến khi bạn click hay gửi event thì lúc này thg ts ms bt 
- Lưu ý:
+ Với thg ngModule: thì lấy 1 cái instance của thg đó 
VD: <input [(ngModel)]="name" required #model="ngModel" />
@if(model.invalid && model.touched) { cái invalid là kiểu check xem ko hợp lệ, touched là khi click vào r dời đi
  <p >
  Bạn chưa nhập!
</p> 
} -> ko cần viết ts vẫn requied đc à thg model ko phải dom
+  Thg nếu #xxx="something" -> directive /component còn #xxx -> dom
+ Có thể thay thế #item thành ref-item

2) ViewChild/ ViewChildern
- Lấy 1 phần tử từ component, directive, element trong template
- Lấy tham chiếu của phần tử của dom hoặc component
+ DOM: Thg có ElementRef (cái hộp chứa phần tử) còn thg nativeElement chính là cái dom thật
+ Component khi để gọi method
- Sử dụng temlate-view cho component 
- Thg này ko dùng event nó tương tác trực tiếp nhé: thg là forcus, scoll
- Tương tự thì thg viewchildern nó cũng vậy nhưng lấy đc nhiều hơn

## DAY8: TypeScript: Làm ở typescript
1) Data Type
- Thg có kiểu Compile-time(lỗi biên dich) vì thg khi vừa khai báo thg agular đã tự gán type r 
VD: hello = "hss" nếu bạn gán lại hello = 3 sẽ lỗi vì 
- các loại hay dùng :
let someString: string;
let someNumber: number;
let someBoolean: boolean;
let something: any; // có thể gán sang cho bất kỳ kiểu dữ liệu nào khác
let someStringArray: string[]; // tương tự cho number[], boolean[], any[]
let someObject: object;
let someNull: null;
let someUndefined: undefined;
let someUnknown: unknown;
let someNever: never; // ví dụ như một hàm throw exception
let someTuple: [string, number];
let someVoidFunction: () => void; // một hàm không trả về giá trị gì sau khi thực thi
let someFunction: () => string; // một hàm trả về giá trị có type "string" sau khi thực thi
- Thg khi bạn muốn định nghĩa thì dùng type/interface: nếu đinh nghĩa mà viết :? thì là ko bắt buộc khai báo à phải khai báo ngoài class đấy
- Lưu ý cái unknown:dùng khi chưa bt kiểu type là gì yêu cầu cm

2) Class
- Thg dùng acces modified(công cụ sửa quyền truy cập):private, proceted, public,

3) Getter
- Dùng ở ts coi như 1 biến get full() { return this.nam} html: {{full}} -> func giả làm biến

4) Generics : Công cụ giúp code hướng Abstraction(trừu tượng hóa dễ hơn)
- viết 1 lần dùng đc cho nhiều cái -> tái sử dụng
- Thg này tạo BaseService <T>
- Nó có thể tự suy luận để có type hoặc bạn tự gán
- Nó lấy theo kiểu type chứ ko phải kế thừa cái logic
+ Một tham số
VD: function identity<T>(value: T): T {
  return value;
}
identity("hello")  -> identity<string> (value: string) :string 
identity<string>("hello")
+ Nhiều tham số
VD: function mutli<T,U> (a:T,b:U) : [T,U]{
  return [a,b]
}
multi(1,"Multi") 
-> lưu ý nếu nó chỉ có tham số vd <T>(a: T, b: T) mà bạn viết (1,"Mu") là lỗi nhé

+ Hàm
VD: Array/ function getFirst<T>(arr: T[]): T {
  return arr[0];
}
getFirst([1,2,3])  

5) Advanced Type
- Unicon Type: kiểu cái này cái kia either or dùng pipe symbol
function listen(port: string | number) {
  // do listen
}listen('3000'); // ok listen(3000); // ok

function something() :string | number {
}something(1) something("hello")

- Intersection: hiểu đơn giản là kiểu kết hợp nhiều type thành 1, là và-& {id:1} & {b:name}
+ Phải có tất cả các thuộc tính đc dịnh nghĩa à cái type , interface ấy
+ Trong param :test(user : A & B)
+ Trong extend type: nó chút giống kế thừa nhưng ko phải kế thừa yeah hiểu như này nó là gộp lại giữa thg con với thg cha nên khó ghi đè vd thg cha có id : string , thg con  id: number khi gộp sẽ bị lỗi thg kế thừa thì ko sao
+ Trong generic: function merge<T1, T2>(o1: T1, o2: T2): T1 & T2 {
  return { ...o1, ...o2 };
}
merge({ foo: 'bar' }, { bar: 'foo' });

- Conditional Type:kiểu điều kiện hay if/else trong ts
+ T extends U ? X : Y
+ type test <T> T extend string ? "Test" : "Number"
  type A = test <"Hello"> /"Test"
  type B = test <123> / "Number"

-  Type Alias:  đặt tên thôi chứ j đặt tên kiểu 

## DAY9 : Content Projection: Làm ở Content-Projection
- Đơn giản nó là chỗ để chứa nội dung từ bên ngoài component truyền vào
- Giả sử bạn ko dùng ngContent mà bạn viết như này <app-ngC><p>hello</p></app-ngC> thì nó ko sẽ hiển thị cái hello cái ngContent như cái lỗ giúp thg kia chui vào ấy
- Còn nếu bạn dùng 2 cái ngContent thì nó sẽ ưu tiên nhét lỗ cái sau :)
- ng-content và selector: lọc nội dung cái nào có ms đc đưa vào và đúng thứ thự
+ <ng-content select=".title"></ng-content>
+ <ng-content select="h1"></ng-content>
+ <ng-content select="[header]"></ng-content>

## DAY10: ng-template, ngTemplateOutlet và ng-container trong Angular: Làm ở day14-Day100
1) ng-template
- Cũng là template chưa render UI cần có dấu hiệu
- Thg khi dùng cho *ngIf à nó ko cần cho thg @if đâu nhé 
<div *ngIf="data; else loading">
  <p>{{ data }}</p>
</div>
<ng-template #loading>
  <p>Loading...</p>
</ng-template>
- Dùng đc một mình với tempalte varible nhé  nhưng cần kết hợp ngTemlateOutlet

2) ngTemplateOutlet: render cái thg ng-template
<ng-template #loading>
  <p>Loading...</p>
</ng-template>
<div *ngTemplateOutlet="loading"></div>

3) ngContainer:dùng nó thì ko tạo thêm thẻ kiểu dom ảo ấy
- <ng-container *ngFor="let item of list">
  <p>{{ item }}</p>
</ng-container>

## DAY11: Dependency Injection : Làm ở Dependency-Injection 
# I-Dùng service
1) Khái niệm: Đơn giản nó desgin patten: mẫu thiết kế mà dùng để cung cấp cho dịch vụ class (component,serive, directive,...) mà ko cần tạo ra nó
- Hiểu đơn giản có 3 đứa đi
+ Service: Bên cung cấp
+ Componet: Bên tiêu thụ
+ Inject: Thư kí điều phối

2) Luồng hoạt động
- Khởi tạo Servie: dk kho cung cấp , cái root để cho thấy toàn cục
- Xin cung cấp, yêu cầu đặt hàng bằng inject
- Hê thống injector kiểm tra nếu chưa có thì new cái servie còn có r thì lấy cái cũ , à cái này nó làm tự động khi viết inject
- Đưa sản phẩm đã yêu cầu gán vào cái mình muốn

3) Cách dùng
- Chủ động bạn gọi trực tiếp đến thg cung cấp yêu cầu nó đưa mau à thg là gọi hàm nhé 
+ Kiểu bạn tạo 1 hàm ở thg servie rồi thg kia sẽ gọi luôn dến cái hàm dó
- Bị động thì dùng singal theo dõi 
+ Tạo 1 signal hay cái loa
+ Thg kia đăng kí singal lắng nghe
+ Signal thay đổi j thì html thay đổi theo
- Bạn có khởi tạo riêng hoặc chung
+ Chung: Giả sử có 2 thg A và B đều yêu cầu cái service , cái servie đó có 1 mảng nếu thg A thêm 1 item vào mảng thì thg B cũng thấy
+ Riêng: Dùng providers: [CardSerive], thì giả sử thg A ấy riêng dk thì khi nó thêm 1 item thì thg B ko thấy vì 2 thg khác nhau r

# II-Dùng component ns truyện vs nhau
1) Ý tưởng: Thông thg muốn truyền dữ liệu các kiểu từ thg cha xg thằng con thì cứ input mà triển nhưng giả sử có nhiều thg con thì sao bạn phải tạo cho mỗi đứa con 1 cái output để báo lại cho thg cha nữa và phải có 1 event để dánh mấu ấy 
- Cách bt: thg cha phải tạo 1 cái hàm lắng nghe nữa, ở html thì phải nối dây với cái output bằng $envent ns chung dài dòng
- Dùng DI , bạn cũng nhận cái dữ liệu từ input nhưng thay vì thg cha phải tạo hàm và bị hét rằng nghe chưa thì di nó sẽ tự chạy luôn 

-> thì chỉ 1 loạt    <p>{{ item }}</p> đc in ra thôi

# III-Provider Syntax: useClass, useValue, useExisting, useFactory
1) Khái niệm: Tập hợp hướng dẫn cung cấp cho thg di tạo ra 1 thực thể
-  Thg dùng ở thg cha ns chung quản lý
- Thg như này nhé thg cha component nó sẽ có prodive : [cardSerive] tất nhiên thg cha vẫn phải inject vào để lấy sau đó những thg nào nằm trong thg cha thì có thể inject vào cardServie để lấy nó sẽ đi ngược lên thg cha
- Tại sao thg cha phải tạo riêng rồi inject nữa vì làm v để nếu có nhiều con nó vẫn sẽ dùng chung cái instance đó chứ ko tạo hàng chục cái khác nhau

# IV- Forward Reference (forwardRef)


## DAY12: ContentChild và ContentChildren : Làm ở ContentChild-ContentChildren
1) Khái niệm : Thay vì lấy dom hay componet template thì nó chỉ lấy thg ng-content hay chính xác thì là cái mà đc nhét vào thg component
2) Ứng dụng:
- Người ta ít khi dùng nó độc lập vì chỉ lấy đc mấy cái của thg ngContent
- Họ thg kết hợp với ng-template để kiểm soát đc cái render đúng theo mong muốn
- Nó là lazy nhé: render theo mong muốn còn vì sao ko if thì bt bạn chỉ cần  
<app> <ng-template></ng-template> </app> <ng-template></ng-template> </app>
nếu dùng if thì @if(....) {} @if(....) {} @if(....) {} ns chung là dài hơn 

3) Cách dùng  
- Thg đi kèm ng-template và directive
a) Cách 1: Dùng bình thg ko cần ng-template
- Như viewchild thg thôi sửa thuộc tính các kiểu nhưng nó chỉ dùng cho những thg bị chọc 

b) Cách 2: Dùng ng-template và directive:Tại sao thì ứng dụng lazy ở trên nhé
4) ContentChildren: 
- Bạn có thể dùng ng-template nhiều mà ko như kia chỉ lấy 1

## DAY13: Router
1) Cấu hình
- Ở app.config thì thêm cái withComponentInputBinding để nhận input cho dễ
- Ở app.router thì cấu hình 
- Lưu ý khi dùng routerLink="/content" -> thg chỉ nối với component còn [routeLink] = thg là có slug


## DAY14: API
1) Những cái hay có:
- HttpClient
- Observable (RxJS) hoặc convert sang signal
2) Cấu hình 
- Ở app.config thêm provideHttpClient
- Tạo 1 service để quản lý api , tái sử dụng
+ Trong servie đó gọi thg HtttpClient và  Observable
+ Observable: giúp trả về tương tác nhiều lần-dòng dữ liệu

## DAY15: Reactive Form- Làm ở reactive form
1) Khai báo: ReactiveFormsModule ,FormControl,FormGroup,Validator, Validators,FormBuilder
2) Khái niệm:
- FormControl: Đơn vị nhỏ nhất, quản lý trạng thái và giá trị của 1 input duy nhất
- FormGroup : Nhóm các FormControl, trạng thái của group là valid nếu all thg con đều valid
- FormBuilder: Cách dùng mới của thg formcontrol
- FormArray:
- nonNullable: để xác định rằng thg này ko có null kể cả reset this.fb.nonNullable.group

- Ở trong html thì cái formControlName: nó chỉ lấy key name trong group còn formContro thì nó lấy thẳng thg khi tạo riêng formcontrol ms dùng đc

3) Kĩ: 
- Touched, dirty, error
- validator: requied, maxLength,minLength
- this.form.patchValue(): thay 1 phần ,this.form.setValue(): thay tất, this.form.reset() :reset về null hoặc undifiend

4) Nâng cao 
a) Nested FormGroup: lồng nhau mấy thg group
- Ở ts thì : userForm = this.fb.nonNullable.group({
  name: [''],
  // Nhóm địa chỉ lồng bên trong
  address: this.fb.nonNullable.group({
    city: ['Hà Nội'],
    street: ['']
  })
});
còn ở html
  <form [formGroup]="userForm">
  <input formControlName="userName">
  <div formGroupName="address">
    <input formControlName="city" placeholder="Thành phố">
    <input formControlName="street" placeholder="Tên đường">
  </div>
</form>
- muốn lấy cái sâu bên trong thì 
+ cách 1 là userForm.get('address.city') ở html 
+ cách 2 thì tạo 1 getter trong ts: get cityControl() { return this.userForm.get('address.city');} sau đó ở html thì viết cái cityControl ?.invalid

b) FormArray: Nó gồm cả nhiều cái thg group và control, nó là mảng chưa 2 thg kia thậm chí mấy thg formarray khác

## DAY16: Pipe
- pipe chuyển dữ liệu
- Chỉ dùng ở html, hiển thị ko xử lí logic
- {{ data | json}} : chuyển sang json , {{ name | uppercase}} : chuyển sang in hoa, {{ today | date:'dd/MM/yyyy' }} ,{{ today | date:'short' }}



## Lưu ý:
- ngOnit:Thg thì thằng này sẽ chỉ dùng để khởi tạo dữ liệu, gọi thôi thôi nó ko truy cập đc dom đâu đáy à thêm nữa thg này mục đích chính ko phải để lưu đâu nhé thg singal ms kìa
+ Có Inject/Input: ngOnInit là nơi "kết nối" (lấy dữ liệu từ Service, xử lý dữ liệu từ Cha).
+ KHÔNG CÓ cả hai: ngOnInit chỉ là nơi để bạn "setup" những gì thuộc về riêng mình (như chạy một cái đồng hồ đếm ngược setInterval hay định nghĩa một danh sách tĩnh).

* Constructor: Khởi tạo class (nhưng chưa có HTML).
ngOnInit: Khởi tạo dữ liệu logic (vẫn chưa có HTML).
ngAfterContentInit: Lúc này các nội dung bạn nhét vào giữa cặp thẻ (<ng-content>) mới bắt đầu "có mặt". Đây là lúc @ContentChild mới có giá trị.
ngAfterViewInit: Lúc này toàn bộ HTML của chính Component đó mới vẽ xong. Đây là lúc @ViewChild mới có giá trị.

- CommonModule: *ngIf *ngFor *ngSwitch [ngClass], [ngStyle] 
| date, | json, | uppercase (các Pipes)
ngTemplateOutlet
day17 day27 day35

