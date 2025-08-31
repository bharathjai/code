
export type Snippet = {
  id: number;
  code: string;
  language: 'python' | 'cpp' | 'java'; // Constrained to supported languages
  answer: string;
};

export const codeSnippets: Snippet[] = [
  {
    id: 1,
    code: `
def main():
    x = [1, 2, 3]
    y = x
    y.append(4)
    print(x)

main()`,
    language: "python",
    answer: "[1, 2, 3, 4]"
  },
  {
    id: 2,
    code: `
public class Main {
    public static void main(String[] args) {
        String s1 = "hello";
        String s2 = new String("hello");
        System.out.println(s1 == s2);
    }
}`,
    language: "java",
    answer: "false"
  },
  {
    id: 3,
    code: `
#include <iostream>

int main() {
    int i = 5;
    std::cout << i++ << " " << ++i;
    return 0;
}`,
    language: "cpp",
    answer: "5 7" // Behavior can be undefined, but this is a common output
  },
  {
    id: 4,
    code: `
def main():
    a = 10
    def inner():
        a = 20
        print(a)
    inner()
    print(a)
main()`,
    language: "python",
    answer: "20\n10"
  },
  {
    id: 5,
    code: `
public class Main {
    public static void main(String[] args) {
        try {
            System.out.print("A");
            int x = 1 / 0;
            System.out.print("B");
        } catch (Exception e) {
            System.out.print("C");
        } finally {
            System.out.print("D");
        }
    }
}`,
    language: "java",
    answer: "ACD"
  },
  {
    id: 6,
    code: `
#include <iostream>
#include <vector>

int main() {
    std::vector<int> v = {10, 20, 30};
    int& ref = v[1];
    ref = 50;
    std::cout << v[1];
    return 0;
}`,
    language: "cpp",
    answer: "50"
  },
  {
    id: 7,
    code: `
def main():
    s = {1, 2, 2, 3, 4, 4}
    print(len(s))

main()`,
    language: "python",
    answer: "4"
  },
  {
    id: 8,
    code: `
#include <iostream>

int main() {
    bool b = 10 > 5 && 0;
    std::cout << std::boolalpha << b;
    return 0;
}`,
    language: "cpp",
    answer: "false"
  }
];
